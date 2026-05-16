<script lang="ts" setup>
import dayjs from "dayjs";
import { convertCurrency } from "~/lib/convertCurrency";
import { useDealSlideStore } from "~/stores/deal-slide.store";

const store = useDealSlideStore();
</script>
<template>
  <div class="border-border bg-black/20 rounded p-3">
    <div class="uppercase font-bold text-xl mb-4">О сделке</div>
    <KanbanSlideoverLabel label-text="Наименование">
      <h2>{{ store.card?.name }}</h2>
    </KanbanSlideoverLabel>
    <KanbanSlideoverLabel label-text="Сумма">
      {{ convertCurrency(store.card?.price || 0) }}
    </KanbanSlideoverLabel>
    <KanbanSlideoverLabel label-text="Статус">
      <UiBadge variant="outline">{{ store.card?.status }}</UiBadge>
    </KanbanSlideoverLabel>
    <KanbanSlideoverLabel label-text="Клиент">
      <h2>{{ store.card?.companyName }}</h2>
    </KanbanSlideoverLabel>
    <KanbanSlideoverLabel label-text="Дата создания">
      <h2>{{ dayjs(store.card?.$createdAt).format("DD MMMM YYYY") }}</h2>
    </KanbanSlideoverLabel>
  </div>
</template>
