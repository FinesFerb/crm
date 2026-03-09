<script lang="ts" setup>
import { useQuery } from "@tanstack/vue-query";
import { getAppwrite } from "~/lib/appwrite";
import type { ICustomer } from "~/types/deals.types";
const { tablesDb } = getAppwrite();

const { data, isLoading } = useQuery({
  queryKey: ["customers"],
  queryFn: () =>
    tablesDb.listRows({
      databaseId: "699942e600231a20c577",
      tableId: "customers",
    }),
});
</script>

<template>
  <div class="p-10">
    <h1 class="font-bold text-2xl mb-10">Наши клиенты</h1>
    <div v-if="isLoading">Loading...</div>
    <UiTable v-else>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead class="w-20">Изображение</UiTableHead>
          <UiTableHead class="w-50">Наименование</UiTableHead>
          <UiTableHead class="w-50">Email</UiTableHead>
          <UiTableHead>Откуда пришел</UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <UiTableRow
          v-for="customer in (data?.rows as unknown as ICustomer[])"
          :key="customer.$id"
        >
          <UiTableCell>   
            <NuxtLink :href="`/customers/edit/${customer.$id}`">
              <NuxtImg
                :src="customer.avatar_url"
                :alt="customer.name"
                width="50"
                height="50"
                class="rounded-full"
              />
            </NuxtLink>
          </UiTableCell>
          <UiTableCell class="font-medium">{{ customer.name }}</UiTableCell>
          <UiTableCell>{{ customer.email }}</UiTableCell>
          <UiTableCell>{{ customer.from_source }}</UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>
  </div>
</template>
