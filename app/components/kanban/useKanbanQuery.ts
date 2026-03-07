import { useQuery } from "@tanstack/vue-query";
import { getAppwrite } from "~/lib/appwrite";
import { KANBAN_DATA } from "./kanban.data";
import type { IDeal } from "~/types/deals.types";
import type { IColumn } from "./kanban.types";
import { Query } from "appwrite";

const { tablesDb } = getAppwrite();

export function useKanbanQuery() {
  return useQuery({
    queryKey: ["deals"],
    queryFn: () =>
      tablesDb.listRows({
        databaseId: "699942e600231a20c577",
        tableId: "deals",
        queries: [Query.select(['*', 'comments.*', 'customer.*'])],
      }),
    select(data) {
      const newBoard: IColumn[] = KANBAN_DATA.map((column) => ({
        ...column,
        items: [],
      }));
      const deals = data.rows as unknown as IDeal[];
      for (const deal of deals) {
        const column = newBoard.find((x) => x.id === deal.status);
        if (column) {
          column.items.push({
            id: deal.$id,
            name: deal.name,
            price: deal.price,
            $createdAt: deal.$createdAt,
            companyName: deal.customer.name,
            status: column.name,
          });
        }
      }
      return newBoard;
    },
  });
}
