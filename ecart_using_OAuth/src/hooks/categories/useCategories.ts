import { useQuery } from "@tanstack/react-query";

import { getCategories } from "../../api/categoryApi";
import { queryKeys } from "../../query/queryKeys";

export const useCategories = () => {

    return useQuery({
        queryKey: queryKeys.categories,
        queryFn: getCategories
    });
};