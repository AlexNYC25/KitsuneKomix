
<template>
  <div class="grid grid-cols-2 gap-4">
    <div class="card bg-card text-card-foreground shadow-sm border-solid border-2 border-border">
      <div class="card-body">
        <h2 class="card-title">Total Tasks</h2>
        <p class="text-3xl font-bold">{{ 0 }}</p>
      </div>
    </div>

    <div class="card bg-card text-card-foreground shadow-sm border-solid border-2 border-border">
      <div class="card-body">
        <h2 class="card-title">Completed Tasks</h2>
        <p class="text-3xl font-bold">{{ 0 }}</p>
      </div>
    </div>

    <div class="card bg-card text-card-foreground shadow-sm border-solid border-2 border-border">
      <div class="card-body">
        <h2 class="card-title">Pending Tasks</h2>
        <p class="text-3xl font-bold">{{ 0 }}</p>
      </div>
    </div>

    <div class="card bg-card text-card-foreground shadow-sm border-solid border-2 border-border">
      <div class="card-body">
        <h2 class="card-title">Failed Tasks</h2>
        <p class="text-3xl font-bold">{{ 0 }}</p>
      </div>
    </div>

  </div>
</template>