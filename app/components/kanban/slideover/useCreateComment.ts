import { useMutation } from "@tanstack/vue-query";
import { useDealSlideStore } from "~/stores/deal-slide.store";

export function useCreateComment({ refetch }: { refetch: () => void }) {
  const store = useDealSlideStore();
  const commentRef = ref<string>();

  const createComment = async (data: { text: string; idDeal: number }) => {
    return $fetch("/api/v1/comment", {
      method: "POST",
      body: data,
    });
  };

  const { mutate } = useMutation({
    mutationKey: ["add comment", commentRef.value],
    mutationFn: () =>
      createComment({ text: commentRef.value!, idDeal: +store.card!.id }),
    onSuccess: () => {
      refetch();
      commentRef.value = "";
    },
  });

  const writeComment = () => {
    if (!commentRef.value) return;
    mutate();
  };

  return { writeComment, commentRef };
}
