import {
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { logout } from "../../api/authApi";
import { queryKeys } from "../../query/queryKeys";

export const useLogout = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,

        onSuccess: () => {

            queryClient.removeQueries({
                queryKey: queryKeys.currentUser
            });

            queryClient.removeQueries({
                queryKey: queryKeys.cart
            });

            queryClient.removeQueries({
                queryKey: queryKeys.wishlist
            });

            window.location.href = "/login";
        }
    });
};