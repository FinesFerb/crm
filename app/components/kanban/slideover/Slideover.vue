<script lang="ts" setup>
import { useDealSlideStore } from "~/stores/deal-slide.store";
const store = useDealSlideStore();
const isLocalOpen = computed({
  get: () => store.isOpen,
  set: (value) => (store.isOpen = value),
});
</script>

<template>
  <div>
    <USlideover v-model:open="isLocalOpen">
      <template #content>
        <UCard
          class="flex flex-col flex-1 overflow-y-auto"
          :ui="{
            body: 'flex-1',
          }"
        >
          <template #header>
            <KanbanSlideoverHeader />
          </template>

          <KanbanSlideoverComments />
        </UCard>
      </template>
    </USlideover>
  </div>
</template>
