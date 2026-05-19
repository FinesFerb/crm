<script lang="ts" setup>
import { useMutation, useQuery } from "@tanstack/vue-query";
import type { ICustomer } from "~/types/deals.types";

interface ICustomerFormState extends Pick<
  ICustomer,
  "avatar" | "email" | "name" | "fromSource"
> {}

interface IInputFileEvent extends Event {
  target: HTMLInputElement;
}

useSeoMeta({
  title: "Редактирование клиента",
});

const route = useRoute();
const customerId = route.params.id as string;

const { handleSubmit, defineField, setFieldValue, setValues, values } =
  useForm<ICustomerFormState>();

const fetchCustomer = async (id: string): Promise<ICustomer> => {
  return $fetch(`/api/v1/customer/${id}`);
};

const { data, isSuccess } = useQuery({
  queryKey: ["get customer", customerId],
  queryFn: () => fetchCustomer(customerId),
});

watch(isSuccess, () => {
  const initialData = data.value as unknown as ICustomerFormState;
  setValues({
    email: initialData.email,
    name: initialData.name,
    avatar: initialData.avatar,
    fromSource: initialData.fromSource || "",
  });
});

const [name, nameAttrs] = defineField("name");
const [email, emailAttrs] = defineField("email");
const [fromSource, fromSourceAttrs] = defineField("fromSource");

const updateCustomer = async (customerId: string, data: ICustomerFormState) => {
  return $fetch(`/api/v1/customer/${customerId}`, {
    method: "PATCH",
    body: data,
  });
};

const { mutate, isPending } = useMutation({
  mutationKey: ["update customer", customerId],
  mutationFn: (data: ICustomerFormState) => updateCustomer(customerId, data),
});

const onSubmit = handleSubmit((values) => {
  mutate(values);
});

const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await $fetch("/api/v1/storage", {
    method: "POST",
    body: formData,
  });
  return response as string;
};

// TODO: Загрузка изображения
const { mutate: uploadImage, isPending: isUploadImagePending } = useMutation({
  mutationKey: ["upload image"],
  mutationFn: (file: File) => uploadFile(file),
  onSuccess(data) {
    setFieldValue("avatar", data);
  },
});
</script>

<template>
  <div class="p-10">
    <h1 class="font-bold text-2xl mb-10">
      Редактирование {{ (data as unknown as ICustomerFormState)?.name }}
    </h1>
    <form @submit="onSubmit">
      <UiInput
        placeholder="Наименование"
        v-model="name"
        v-bind="nameAttrs"
        type="text"
        class="input"
      />
      <UiInput
        placeholder="Email"
        v-model="email"
        v-bind="emailAttrs"
        type="email"
        class="input"
      />
      <UiInput
        placeholder="Откуда пришел?"
        v-model="fromSource"
        v-bind="fromSourceAttrs"
        type="text"
        class="input"
      />
      <img
        v-if="values.avatar || isUploadImagePending"
        :src="values.avatar"
        alt=""
        width="50"
        height="50"
        class="rounded-full my-4"
      />
      <div class="grid w-full max-w-sm items-center gap-1.5 input">
        <label for="">
          <div class="text-sm mb-2">Логотип</div>
          <UiInput
            type="file"
            :onchange="
              (e: IInputFileEvent) =>
                e?.target?.files?.length &&
                e?.target?.files[0] != null &&
                uploadImage(e.target.files[0])
            "
            :disabled="isUploadImagePending"
          />
        </label>
      </div>
      <UButton
        type="submit"
        :disabled="isPending"
        color="neutral"
        variant="outline"
        class="mt-3 cursor-pointer"
      >
        {{ isPending ? "Загрузка..." : "Сохранить" }}
      </UButton>
    </form>
  </div>
</template>

<style scoped>
@reference "~/assets/css/tailwind.css";
.input {
  @apply border-[#161c26] mb-4 placeholder:text-[#748092] focus:border-border transition-colors;
}
</style>
