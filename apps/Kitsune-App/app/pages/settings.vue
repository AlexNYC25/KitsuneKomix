<script setup lang="ts">
definePageMeta({ middleware: "require-auth", layout: "dashboard" });
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold">Settings</h1>
    <p class="text-base-content/70 mt-2">Account settings will live here.</p>
  </section>

  <SettingsLibrariesPanel />
</template>
