import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFromWishlist } from "../../api/wishlistApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useRemoveFromWishlist = () => {

    const queryClient = useQueryClient();
    const { data: user } = useCurrentUser();

    return useMutation({
        mutationFn: (id: number) =>
            removeFromWishlist(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wishlist", user?.id]
            });
        }
    });
};