import { useQuery } from "@tanstack/vue-query";
import { useDealSlideStore } from "~/stores/deal-slide.store";

export function useComments() {
  const store = useDealSlideStore();
  const cardId = store.card?.id || "";

  const fetchComments = async (cardId: string) => {
    return $fetch("/api/v1/comment", {
      method: "GET",
      params: { cardId: cardId },
    });
  };

  return useQuery({
    queryKey: ["deal", cardId],
    queryFn: () => fetchComments(cardId),
  });
}
