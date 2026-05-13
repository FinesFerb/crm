<script lang="ts" setup>
import { MENU_DATA } from "./menu.data";
</script>

<template>
  <div>
    <NuxtLink
      class="flex items-center py-1 px-3 rounded-lg w-full hover:bg-amber-50 dark:hover:bg-gray-700 hover:shadow transition-all mb-2.5"
      v-for="value in MENU_DATA"
      :key="value.name"
      :to="value.url"
    >
      <Icon :name="value.icon" class="mr-3" size="20" />
      <span>{{ value.name }}</span>
    </NuxtLink>
  </div>
</template>
