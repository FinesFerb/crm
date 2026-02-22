<script lang="ts" setup>
import type { ICard, IColumn } from "~/components/kanban/kanban.types";

useHead({
  title: "Home",
});

const dragCardRef = ref<ICard | null>(null);
const sourceColumnRef = ref<IColumn | null>(null);
</script>

<template>
  <div class="py-10 ml-10">
    <h1 class="font-bold text-2xl mb-10">CRM System</h1>
    <div>
      <UiCard class="mb-3" draggable="true">
        <UiCardHeader role="button">Name Card</UiCardHeader>
        <UiCardContent>Company</UiCardContent>
        <UiCardFooter>Date</UiCardFooter>
      </UiCard>
    </div>
  </div>
</template>

<style></style>
