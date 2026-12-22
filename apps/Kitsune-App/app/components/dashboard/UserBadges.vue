<script lang="ts" setup>
import { LogOut, Bot, Settings } from '@lucide/vue';

const drawerOpen = defineModel<boolean>({ default: false });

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

    <div class="divider"></div>

    <div class="flex flex-row w-full mr-6" :class="[ admin ? 'justify-between' : 'justify-center']">    
      <NuxtLink v-if="admin" to="/worker-dashboard" active-class="menu-active" type="button" class="btn btn-ghost btn-sm mt-2 " @click="drawerOpen = false">
        <Bot />
        <p class="text-sm">
          Worker
        </p>
      </NuxtLink>
      
      <NuxtLink to="/settings" active-class="menu-active" type="button" class="btn btn-ghost btn-sm mt-2 " @click="drawerOpen = false">
        <Settings />
        <p class="text-sm">
          Settings
        </p>
      </NuxtLink>
    </div>

    <button type="button" class="btn btn-ghost btn-sm mt-2 w-full " @click="emit('signOut')">
      <LogOut :size="16"/>
      <p class="text-sm">
        Sign out
      </p>
    </button>
  </div>
</template>
