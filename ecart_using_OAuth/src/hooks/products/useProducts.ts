import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../../api/productApi";
import { queryKeys } from "../../query/queryKeys";

export const useProducts = () => {

    return useQuery({
        queryKey: queryKeys.products,
        queryFn: getProducts
    });
};