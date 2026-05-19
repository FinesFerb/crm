<script lang="ts" setup>
import { useAuthStore, useIsLoadingStore } from "~/stores/auth.store";

const fetchLogin = async (
  email: string,
  password: string,
): Promise<{ email: string; name: string; status: boolean }> => {
  return $fetch("/api/v1/auth/login", {
    method: "POST",
    body: { email, password },
  });
};

const fetchRegister = async (
  name: string,
  email: string,
  password: string,
): Promise<{ email: string; name: string; status: boolean }> => {
  return $fetch("/api/v1/auth/register", {
    method: "POST",
    body: { name, email, password },
  });
};

useHead({
  title: "Login",
});

const emailRef = ref("");
const passwordRef = ref("");
const nameRef = ref("");

const isLoadingStore = useIsLoadingStore();
const authStore = useAuthStore();
const router = useRouter();

const login = async () => {
  isLoadingStore.set(true);
  const response = await fetchLogin(emailRef.value, passwordRef.value);
  if (response) {
    authStore.set({
      email: response.email,
      name: response.name,
      status: response.status,
    });
  }
  emailRef.value = "";
  passwordRef.value = "";
  nameRef.value = "";
  await router.push("/");
  isLoadingStore.set(false);
};

const register = async () => {
  isLoadingStore.set(true);
  const response = await fetchRegister(
    nameRef.value,
    emailRef.value,
    passwordRef.value,
  );
  if (response) {
    authStore.set({
      email: response.email,
      name: response.name,
      status: response.status,
    });
  }
  emailRef.value = "";
  passwordRef.value = "";
  nameRef.value = "";

  await router.push("/");
  isLoadingStore.set(false);
};
</script>

<template>
  <div class="flex items-center justify-center min-h-screen w-full">
    <div class="rounded bg-sidebar w-1/4 p-5">
      <h1 class="text-2xl font-bold text-center mb-5">Login</h1>
      <form action="">
        <UiInput
          placeholder="email"
          type="email"
          class="mb-3"
          v-model="emailRef"
        />
        <UiInput
          placeholder="password"
          type="password"
          class="mb-3"
          v-model="passwordRef"
        />
        <UiInput
          placeholder="name"
          type="name"
          class="mb-3"
          v-model="nameRef"
        />
        <div class="flex items-center justify-center gap-5">
          <UiButton type="button" @click="login">Login</UiButton>
          <UiButton type="button" @click="register">Register</UiButton>
        </div>
      </form>
    </div>
  </div>
</template>

<style></style>
