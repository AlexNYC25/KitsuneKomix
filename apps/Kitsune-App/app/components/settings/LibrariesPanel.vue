<script lang="ts" setup>
import { h, ref } from 'vue'
import {
  FlexRender,
  createColumnHelper,
  tableFeatures,
  useTable,
} from '@tanstack/vue-table'
import { Plus } from "@lucide/vue";

// Temp type for library data, should be moved to a file in the future
type LibraryTable = {
  id: number;
  name: string;
  path: string;
  enabled: boolean;
  numberOfComics: number;
  numberOfSeries: number;
  size: number;
}

/**
 * `columnMeta` is a type-only feature slot in Table v9: it types `columnDef.meta`
 * without registering a runtime feature. Alignment lives with the column it
 * belongs to, and the template reads it back for both <th> and <td>.
 */
const features = tableFeatures({
  columnMeta: {} as { align?: 'left' | 'center' | 'right' },
})

/**
 * Locale-free byte formatter: Intl grouping separators can differ between the
 * server render and hydration.
 */
function formatSize(bytes: number) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let value = bytes
  let index = 0
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024
    index += 1
  }
  return index === 0 ? `${value} ${units[index]}` : `${value.toFixed(1)} ${units[index]}`
}

const columnHelper = createColumnHelper<typeof features, LibraryTable>()

const columns = columnHelper.columns([
  {
    accessorKey: 'name',
    header: () => 'Name',
    cell: ({ getValue }) => h('span', { class: 'text-foreground font-medium' }, getValue()),
  },
  {
    accessorKey: 'path',
    header: () => 'Path',
    cell: ({ getValue }) => h('code', {
      class: 'bg-muted text-foreground/80 rounded-field px-1.5 py-0.5 font-mono text-xs',
    }, getValue()),
  },
  {
    accessorKey: 'enabled',
    header: () => 'Status',
    cell: ({ getValue }) => h('span', {
      class: [
        'badge badge-soft badge-sm gap-1.5 font-medium',
        getValue() ? 'badge-success' : 'badge-neutral',
      ],
    }, getValue() ? 'Enabled' : 'Disabled'),
  },
  {
    accessorKey: 'numberOfComics',
    header: () => 'Comics',
    meta: { align: 'right' },
  },
  {
    accessorKey: 'numberOfSeries',
    header: () => 'Series',
    meta: { align: 'right' },
  },
  {
    accessorKey: 'size',
    header: () => 'Size',
    meta: { align: 'right' },
    cell: ({ getValue }) => formatSize(getValue()),
  }
])

const testData = ref<LibraryTable[]>([
  {
    id: 1,
    name: 'New 52',
    path: "/52",
    enabled: true,
    numberOfComics: 32,
    numberOfSeries: 4,
    size: 435356
  }
])

// --- Floating add-library form -------------------------------------------------
// There is no /api/libraries route yet, so a submitted entry is appended to the
// local rows below. When persistence lands, POST { name, path } here and
// refetch the table instead of mutating testData directly.
const addDialog = ref<HTMLDialogElement | null>(null)
const libraryName = ref('')
const libraryPath = ref('')

function openAddDialog() {
  addDialog.value?.showModal()
}

function closeAddDialog() {
  addDialog.value?.close()
}

// The dialog's close event fires on Esc, backdrop and submit alike,
// so the reset lives here and runs no matter how the form was dismissed.
function resetAddForm() {
  libraryName.value = ''
  libraryPath.value = ''
}

function submitAddLibrary() {
  const nextId = testData.value.reduce((max, library) => Math.max(max, library.id), 0) + 1
  testData.value.push({
    id: nextId,
    name: libraryName.value.trim(),
    path: libraryPath.value.trim(),
    enabled: true,
    numberOfComics: 0,
    numberOfSeries: 0,
    size: 0,
  })
  closeAddDialog()
}

const table = useTable({
  features,
  columns,
  // TanStack reads the rows from `data`; the vue adapter accepts a ref there.
  // A key named `testData` is not a table option, so TData could not be
  // inferred from it and the annotated `columns` type no longer matched.
  data: testData,
})

/** Right-aligned columns are the numeric ones, so they also get tabular figures. */
function alignClass(meta?: { align?: 'left' | 'center' | 'right' }) {
  if (meta?.align === 'right') return 'text-right tabular-nums'
  if (meta?.align === 'center') return 'text-center'
  return 'text-left'
}

</script>

<template>
  <section class="pt-10">
    <div id="settings-library-panel-heading" class="flex items-start gap-4">
      <div>
        <h2 class="text-2xl font-bold">Libraries</h2>
        <p class="text-muted-foreground mt-2">Manage your Libraries</p>
      </div>

      <div class="ml-auto">
        <button class="btn btn-primary btn-sm gap-1.5 shadow-sm" type="button" aria-haspopup="dialog" @click="openAddDialog">
          <Plus />
          Add library
        </button>
      </div>
    </div>

    <div id="settings-library-panel-table" class="bg-card text-card-foreground border-border card mt-4 overflow-hidden border shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead class="bg-muted/70 text-muted-foreground border-border border-b text-xs tracking-wide uppercase">
            <tr
              v-for="headerGroup in table.getHeaderGroups()"
              :key="headerGroup.id"
            >
              <th
                v-for="header in headerGroup.headers"
                :key="header.id"
                class="px-4 py-3 font-medium whitespace-nowrap"
                :class="alignClass(header.column.columnDef.meta)"
              >
                <FlexRender
                  v-if="!header.isPlaceholder"
                  :header="header"
                />
              </th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="row in table.getRowModel().rows"
              :key="row.id"
              class="border-border/70 hover:bg-muted/50 border-b transition-colors last:border-b-0"
            >
              <td
                v-for="cell in row.getAllCells()"
                :key="cell.id"
                class="px-4 py-3 align-middle whitespace-nowrap"
                :class="alignClass(cell.column.columnDef.meta)"
              >
                <FlexRender :cell="cell" />
              </td>
            </tr>

            <tr v-if="table.getRowModel().rows.length === 0">
              <td
                :colspan="columns.length"
                class="text-muted-foreground px-4 py-12 text-center text-sm"
              >
                No libraries yet.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="text-muted-foreground border-border border-t bg-muted/40 px-4 py-2 text-xs">
        {{ table.getRowModel().rows.length }}
        {{ table.getRowModel().rows.length === 1 ? 'library' : 'libraries' }}
      </div>
    </div>

    <!-- Floating add-library form: native dialog for focus trap, Esc and backdrop dismissal -->
    <dialog ref="addDialog" class="modal" @close="resetAddForm">
      <div class="modal-box bg-card text-card-foreground border border-border shadow-lg">
        <h3 class="text-lg font-bold">Add library</h3>

        <form class="mt-4 flex flex-col gap-4" @submit.prevent="submitAddLibrary">
          <label class="flex flex-col gap-1.5">
            <span class="text-sm font-medium">Name</span>
            <input
              v-model="libraryName"
              type="text"
              name="name"
              required
              autocomplete="off"
              placeholder="New 52"
              class="input w-full"
            />
          </label>

          <label class="flex flex-col gap-1.5">
            <span class="text-sm font-medium">File path</span>
            <input
              v-model="libraryPath"
              type="text"
              name="path"
              required
              autocomplete="off"
              spellcheck="false"
              placeholder="/mnt/comics"
              class="input w-full font-mono text-sm"
            />
          </label>

          <div class="modal-action">
            <button type="button" class="btn btn-ghost" @click="closeAddDialog">Cancel</button>
            <button type="submit" class="btn btn-primary">Add library</button>
          </div>
        </form>
      </div>

      <button type="button" class="modal-backdrop" aria-label="Close" @click="closeAddDialog">Close</button>
    </dialog>
  </section>
</template>
