<template>
  <div class="wrapper">
    <NuxtImg src="/loader.svg" alt="loader" width="140px"/>
  </div>
</template>

<style scoped>
@reference "../../assets/css/tailwind.css";

.wrapper {
  @apply bg-sidebar flex items-center justify-center w-screen h-screen;
}
</style>
