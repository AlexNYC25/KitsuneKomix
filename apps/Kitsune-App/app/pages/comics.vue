<script setup lang="ts">
definePageMeta({ middleware: "require-auth", layout: "dashboard" });
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold">Comics</h1>
    <p class="text-muted-foreground mt-2">Your comic collection will live here.</p>
  </section>
</template>
