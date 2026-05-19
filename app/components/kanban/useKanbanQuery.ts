import { useQuery } from "@tanstack/vue-query";
import { KANBAN_DATA } from "./kanban.data";
import type { IDeal } from "~/types/deals.types";
import type { IColumn } from "./kanban.types";

const fetchDeals = async (): Promise<IDeal[]> => {
  return $fetch("/api/v1/deal");
};

export function useKanbanQuery() {
  return useQuery({
    queryKey: ["deals"],
    queryFn: fetchDeals,
    select(data) {
      const newBoard: IColumn[] = KANBAN_DATA.map((column) => ({
        ...column,
        items: [],
      }));
      const deals = data as unknown as IDeal[];
      for (const deal of deals) {
        const column = newBoard.find((x) => x.id === deal.status);
        if (column) {
          column.items.push({
            id: deal.id,
            name: deal.name,
            price: deal.price,
            $createdAt: deal.createdAt,
            companyName: deal.customer.name,
            status: column.name,
          });
        }
      }
      return newBoard;
    },
  });
}
