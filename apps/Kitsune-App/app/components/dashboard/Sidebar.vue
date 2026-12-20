<script lang="ts" setup>
// The nav writes `false` when a link is tapped, so the open state is a model.
// `required` and `default` cannot both be set on a model, so only the default is.
const drawerOpen = defineModel<boolean>({ default: false });

</script>

<template>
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
</template>