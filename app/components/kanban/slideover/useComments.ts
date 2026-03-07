import { useQuery } from "@tanstack/vue-query";
import { Query } from "appwrite";
import { getAppwrite } from "~/lib/appwrite";
const { tablesDb } = getAppwrite();

export function useComments() {
  const store = useDealSlideStore();
  const cardId = store.card?.id || "";
  return useQuery({
    queryKey: ["deal", cardId],
    queryFn: () =>
      tablesDb.getRow({
        databaseId: "699942e600231a20c577",
        tableId: "deals",
        rowId: cardId,
        queries: [Query.select(["*", "comments.*", "customer.*"])],
      }),
  });
}
