import { useQuery } from "@tanstack/react-query";

import { getCurrentUser } from "../../api/authApi";
import { queryKeys } from "../../query/queryKeys";

export const useCurrentUser = () => {
    return useQuery({
        queryKey: queryKeys.currentUser,
        queryFn: getCurrentUser,
        retry: false
    });
};