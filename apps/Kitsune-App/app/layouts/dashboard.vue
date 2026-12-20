<script setup lang="ts">
import { authClient } from "~/utils/auth-client";

const { data: session } = await authClient.useSession(useFetch);
const user = computed(() => session.value?.user);

// Single behaviour at every screen size: the sidebar is always hidden until the
// toolbar button slides it in, and the backdrop takes it back out.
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
    <header class="bg-base-200 border-base-300 sticky top-0 z-50 flex h-14 items-center gap-2 border-b px-4">
      <button
        type="button"
        class="btn btn-square btn-ghost"
        aria-label="Toggle navigation"
        aria-controls="app-sidebar"
        :aria-expanded="drawerOpen"
        @click="drawerOpen = !drawerOpen"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div class="font-semibold">Kitsune Komix</div>
    </header>

    <!-- Backdrop: covers everything the sidebar does not, click dismisses it -->
    <div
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
      <ul class="menu w-full flex-1">
        <li>
          <NuxtLink to="/" exact-active-class="menu-active" @click="drawerOpen = false">Home</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/comics" active-class="menu-active" @click="drawerOpen = false">Comics</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/settings" active-class="menu-active" @click="drawerOpen = false">Settings</NuxtLink>
        </li>
      </ul>

      <div class="border-base-300 border-t p-2">
        <div class="truncate text-sm opacity-60">{{ user?.email }}</div>
        <p v-if="user?.admin" class="badge badge-primary badge-sm mt-1">Admin</p>
        <button type="button" class="btn btn-ghost btn-sm mt-2 w-full" @click="signOut">Sign out</button>
      </div>
    </aside>

    <!-- Content -->
    <main class="p-6">
      <slot />
    </main>
  </div>
</template>
