<script setup lang="ts">
import { Menu } from '@lucide/vue';
import { authClient } from "~/utils/auth-client";

const { data: session } = await authClient.useSession(useFetch);
const user = computed(() => session.value?.user);

const drawerOpen = ref(false);

async function signOut() {
  drawerOpen.value = false;
  await authClient.signOut();
  await navigateTo("/login");
}
</script>

<template>
  <div class="min-h-screen">
    <!-- Toolbar: stays above the backdrop and the sidebar, so its button can
         both open and close the drawer at any screen size -->
    <header id="toolbar" class="bg-base-200 border-base-300 sticky top-0 z-50 flex h-14 items-center gap-2 border-b px-4">
      <button
        type="button"
        class="btn btn-square btn-ghost"
        aria-label="Toggle navigation"
        aria-controls="app-sidebar"
        :aria-expanded="drawerOpen"
        @click="drawerOpen = !drawerOpen"
      >
        <Menu />
      </button>
      <div class="font-semibold">Kitsune Komix</div>
    </header>
 
    <!-- Backdrop: covers everything the sidebar does not, click dismisses it -->
    <div
      id="sidebar-backdrop"
      v-if="drawerOpen"
      class="bg-black/30 fixed inset-y-0 right-0 left-64 z-30"
      aria-hidden="true"
      @click="drawerOpen = false"
    />

    <!-- Sidebar: slides in from the left, under the toolbar -->
    <aside
      id="app-sidebar"
      class="bg-base-200 border-base-300 fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r p-4 pt-20 transition-transform duration-200"
      :class="drawerOpen ? 'translate-x-0' : '-translate-x-full'"
      :inert="drawerOpen ? undefined : true"
    >
      <DashboardSidebar v-model="drawerOpen" />
      <DashboardUserBadges :email="user?.email" :admin="user?.admin" @sign-out="signOut" v-model="drawerOpen"/>
    </aside>

    <!-- Content -->
    <main class="p-6">
      <slot />
    </main>
  </div>
</template>
