import { useQuery } from "@tanstack/react-query";

import { getProduct } from "../../api/productApi";
import { queryKeys } from "../../query/queryKeys";

export const useProduct = (id: string) => {

    return useQuery({
        queryKey: queryKeys.product(id),

        queryFn: () => getProduct(id),

        enabled: Boolean(id)
    });
};