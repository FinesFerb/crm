<script lang="ts" setup>
import type { IComment } from "~/types/deals.types";
import { useComments } from "./useComments";
import { useCreateComment } from "./useCreateComment";
import dayjs from "dayjs";

const { data, refetch, isLoading } = useComments();
const { writeComment, commentRef } = useCreateComment({ refetch });
const comments = data as unknown as IComment[];
</script>

<template>
  <UiInput
    placholder="Оставьте комментарий"
    v-model="commentRef"
    @keyup.enter="writeComment"
  />

  <UiSkeleton v-if="isLoading" class="w-full h-19 rounded mt-5" />
  <div v-else-if="comments">
    <div
      v-for="comment in comments"
      :key="comment.id"
      class="flex items-start mt-5"
    >
      <Icon name="radix-icons:chat-bubble" class="mr-3 mt-1" size="25" />
      <div class="border-border bg-black/20 rounded p-3 w-full">
        <div class="mb-3 text-sm">
          Комментарий {{ dayjs(comment.createdAt).format("HH:mm") }}
        </div>
        <p>{{ comment.text }}</p>
      </div>
    </div>
  </div>
</template>
