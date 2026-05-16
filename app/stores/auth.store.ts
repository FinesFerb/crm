import { defineStore } from "pinia";

export interface IAuthStore {
  email: string;
  name: string;
  status: boolean;
}

const defaultValue: { user: IAuthStore } = {
  user: {
    email: "",
    name: "",
    status: false,
  },
};

export const useAuthStore = defineStore("auth", {
  state: () => defaultValue,
  getters: {
    isAuth: (state) => state.user.status,
  },
  actions: {
    clear() {
      this.user = defaultValue.user;
    },
    set(input: IAuthStore) {
      this.user = input;
    },
  },
});

export const useIsLoadingStore = defineStore("isLoading", {
  state: () => ({ isLoading: true }),
  actions: {
    set(input: boolean) {
      this.$patch({ isLoading: input });
    },
  },
});