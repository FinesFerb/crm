import { useMutation } from "@tanstack/vue-query";
import { ID } from "appwrite";
import { getAppwrite } from "~/lib/appwrite";
const { tablesDb } = getAppwrite();

export function useCreateComment({ refetch }: { refetch: () => void }) {
  const store = useDealSlideStore();
  const commentRef = ref<string>();

  const { mutate } = useMutation({
  mutationKey: ["add comment", commentRef.value],
    mutationFn: () =>
      tablesDb.createRow({
        databaseId: "699942e600231a20c577",
        tableId: "comments",
        rowId: ID.unique(),
        data: { text: commentRef.value, deal: store.card?.id },
      }),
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
