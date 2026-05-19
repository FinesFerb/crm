<script lang="ts" setup>
import { useAuthStore, useIsLoadingStore, type IAuthStore } from "~/stores/auth.store";

const isLoadingStore = useIsLoadingStore();
const authStore = useAuthStore();
const router = useRouter();
onMounted(async () => {
  try {
    const user: IAuthStore = await $fetch("/api/v1/auth/account");
    if (user) authStore.set(user);
  } catch (error) {
    router.push("/login");
  } finally {
    isLoadingStore.set(false);
  }
});
</script>

<template>
  <LayoutLoader v-if="isLoadingStore.isLoading" />
  <section v-else :class="{ grid: authStore.isAuth }" style="min-height: 100vh">
    <LayoutSidebar v-if="authStore.isAuth" />
    <div>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 6fr;
}
</style>
