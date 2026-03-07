<script lang="ts" setup>
import { useMutation } from "@tanstack/vue-query";
import type { IDeal } from "~/types/deals.types";
import { getAppwrite } from "~/lib/appwrite";
import { ID } from "appwrite";

const { tablesDb } = getAppwrite();

const isOpenform = ref<boolean>(false);

interface IDealFormState extends Pick<IDeal, "name" | "price"> {
  customer: {
    email: string;
    name: string;
  };
  status: string;
}

interface props {
  status: string;
  refetch: () => void;
}

const props = withDefaults(defineProps<props>(), {
  status: "",
});

const { handleSubmit, handleReset, defineField } = useForm<IDealFormState>({
  initialValues: {
    status: props.status,
  },
});

const [name, nameAttrs] = defineField("name");
const [price, priceAttrs] = defineField("price");
const [customerName, customerNameAttrs] = defineField("customer.name");
const [customerEmail, customerEmailAttrs] = defineField("customer.email");

const { mutate, isPending } = useMutation({
  mutationKey: ["create a new deal"],
  mutationFn: (data: IDealFormState) =>
    tablesDb.createRow({
      databaseId: "699942e600231a20c577",
      tableId: "deals",
      rowId: ID.unique(),
      data: data,
    }),
  onSuccess() {
    props.refetch();
    handleReset();
  },
});

const onSubmit = handleSubmit(values => mutate(values))
</script>

<template>
  <div class="text-center mb-2">
    <button
      class="transition-all opacity-5 hover:opacity-100 hover:text-[#a252c8] cursor-pointer"
      @click="isOpenform = !isOpenform"
    >
      <Icon
        v-if="isOpenform"
        name="radix-icons:arrow-up"
        class="fade-in-100 fade-out-0"
        size="30"
      />
      <Icon
        v-else
        name="radix-icons:plus-circled"
        class="fade-in-100 fade-out-0"
        size="30"
      />
    </button>
  </div>
  <form v-if="isOpenform" @submit="onSubmit" class="form">
    <UiInput
      placeholder="Наименование"
      v-model="name"
      v-bind="nameAttrs"
      type="text"
      class="input"
    />
    <UiInput
      placeholder="Сумма"
      v-model="price"
      v-bind="priceAttrs"
      type="number"
      class="input"
    />
    <UiInput
      placeholder="Email"
      v-model="customerEmail"
      v-bind="customerEmailAttrs"
      type="email"
      class="input"
    />
    <UiInput
      placeholder="Компания"
      v-model="customerName"
      v-bind="customerNameAttrs"
      type="text"
      class="input"
    />

    <button class="btn" :disabled="isPending">
      {{ isPending ? "Загрузка..." : "Добавить" }}
    </button>
  </form>
</template>

<style scoped>
@reference "../../assets/css/tailwind.css";

.input {
  @apply border-[#161c26] mb-2 placeholder:text-[#748092]
  focus:border-border transition-colors;
}

.btn {
  @apply text-xs border py-1 px-2 rounded cursor-pointer border-[#161c26]
  hover:border-[#482c65] transition-colors
  text-[#55575a] hover:text-black;
}

.form {
  @apply mb-3 block;
  animation: show 0.3s ease-in-out;
}

@keyframes show {
  from {
    border-color: #a252c83d;
    transform: translateY(-35px);
    opacity: 0.4;
  }

  90% {
    border-color: #a252c83d;
  }

  to {
    border-color: transparent;
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
