<script lang="ts" setup>
// Display-only: the session owns these values, nothing here writes back to them,
// so they are plain props rather than v-models.
withDefaults(
  defineProps<{
    email?: string;
    admin?: boolean | null;
  }>(),
  { email: "", admin: false },
);

const emit = defineEmits<{
  signOut: [];
}>();
</script>

<template>
  <div class="border-base-300 border-t p-2">
    <div class="truncate text-sm opacity-60">{{ email }}</div>
    <p v-if="admin" class="badge badge-primary badge-sm mt-1">Admin</p>
    <button type="button" class="btn btn-ghost btn-sm mt-2 w-full" @click="emit('signOut')">Sign out</button>
  </div>
</template>
