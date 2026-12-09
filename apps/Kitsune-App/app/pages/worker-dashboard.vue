<script setup lang="ts">
definePageMeta({ middleware: "require-auth", layout: "dashboard" });
</script>

<template>
  <div class="flex flex-col gap-4">
    <WorkerDashboardHeading />
    <WorkerDashboardCounts />
    <WorkerDashboardTable />
  </div>
</template>