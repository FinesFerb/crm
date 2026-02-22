<script lang="ts" setup>
import { getAppwrite } from "~/lib/appwrite";
import { useAuthStore, useIsLoadingStore } from "~/stores/auth.store";

const { account } = getAppwrite();
const isLoadingStore = useIsLoadingStore();
const authStore = useAuthStore();
const router = useRouter();

const logout = async () => {
  isLoadingStore.set(true);
  await account.deleteSession({ sessionId: "current" });
  authStore.clear();
  await router.push("/login");
  isLoadingStore.set(false);
};
</script>

<template>
  <aside class="px-5 py-8 bg-sidebar h-full relative w-full">
    <NuxtLink href="/" class="mb-10 block">
      <NuxtImg src="/logo.svg" alt="logo" width="140px" class="mx-auto">
      </NuxtImg>
    </NuxtLink>
    <button
      class="absolute top-2 right-3 transition-colors hover:text-purple-400 cursor-pointer"
      @click="logout"
    >
      <Icon name="line-md:logout" size="20" />
    </button>
    <LayoutMenu />
  </aside>
</template>

<style scoped></style>
