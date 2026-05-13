<script lang="ts" setup>
import { getAppwrite } from "~/lib/appwrite";
import { useAuthStore, useIsLoadingStore } from "~/stores/auth.store";

const { account } = getAppwrite();
const isLoadingStore = useIsLoadingStore();
const authStore = useAuthStore();
const router = useRouter();
const colorMode = useColorMode();
const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(_isDark) {
    colorMode.preference = _isDark ? 'dark' : 'light'
  }
})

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
    <UButton
      class="absolute top-1 left-3 hover:text-purple-400 cursor-pointer"
      :icon="isDark ? 'i-lucide-moon' : 'i-lucide-sun'"
      color="neutral"
      variant="ghost"
      :aria-label="`Switch to ${isDark ? 'light' : 'dark'} mode`"
      @click="isDark = !isDark"
    />
    <NuxtLink href="/" class="mb-10 block">
      <NuxtImg src="/logo2.svg" alt="logo" width="140px" class="mx-auto">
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
