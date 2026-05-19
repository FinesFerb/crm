<script lang="ts" setup>
import type { ICard, IColumn } from "~/components/kanban/kanban.types";
import { useKanbanQuery } from "~/components/kanban/useKanbanQuery";
import { useDealSlideStore } from "~/stores/deal-slide.store";
import { convertCurrency } from "~/lib/convertCurrency";
import dayjs from "dayjs";
import { useMutation } from "@tanstack/vue-query";
import type { EnumStatus } from "~/types/deals.types";
import { generateColumnStyle } from "~/components/kanban/generate-gradient";

useHead({
  title: "Home",
});

const colorMode = useColorMode();

const dragCardRef = ref<ICard | null>(null);
const sourceColumnRef = ref<IColumn | null>(null);

const { data, isLoading, refetch } = useKanbanQuery();
const store = useDealSlideStore();

type TypeMutationVariables = {
  docId: string;
  status: EnumStatus;
};

const updateDeal = async (
  id: string,
  status: EnumStatus,
) => {
  return $fetch(`/api/v1/deal/${id}`, {
    method: "PATCH",
    body: { status },
  });
};

const { mutate } = useMutation({
  mutationKey: ["move card"],
  mutationFn: ({ docId, status }: TypeMutationVariables) => updateDeal(docId, status),
  onSuccess: () => refetch(),
});

function handleDragStart(card: ICard, column: IColumn) {
  ((dragCardRef.value = card), (sourceColumnRef.value = column));
}

function handleDragOver(event: DragEvent) {
  event.preventDefault();
}

function handleDrop(targetColumn: IColumn) {
  if (dragCardRef.value && sourceColumnRef.value) {
    mutate({ docId: dragCardRef.value.id, status: targetColumn.id });
  }
}
</script>

<template>
  <div class="py-10 ml-10">
    <h1 class="font-bold text-2xl mb-10">CRM System</h1>
    <div v-if="isLoading">Loading...</div>
    <div v-else>
      <div class="grid grid-cols-5 gap-16">
        <div
          v-for="(column, index) in data"
          :key="column.id"
          @dragover="handleDragOver"
          @drop="() => handleDrop(column)"
          class="min-h-screen"
        >
          <div
            class="rounded py-1 px-5 mb-2 text-center"
            :style="generateColumnStyle(index, data?.length, colorMode.value === 'dark')"
          >
            {{ column.name }}
          </div>
          <KanbanCreateDeal :refetch="refetch" :status="column.id" />
          <UiCard
            v-for="card in column.items"
            :key="card.id"
            class="mb-5 dark:bg-slate-400 bg-amber-100"
            draggable="true"
            @dragstart="() => handleDragStart(card, column)"
          >
            <UiCardHeader
              class="cursor-pointer"
              role="button"
              @click="store.set(card)"
            >
              <UiCardTitle>{{ card.name }}</UiCardTitle>
              <UiCardDescription>{{
                convertCurrency(card.price)
              }}</UiCardDescription>
            </UiCardHeader>
            <UiCardContent>Компания {{ card.companyName }}</UiCardContent>
            <UiCardFooter>{{
              dayjs(card.$createdAt).format("DD MMMM YYYY")
            }}</UiCardFooter>
          </UiCard>
        </div>
      </div>
      <KanbanSlideover />
    </div>
  </div>
</template>
