import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToWishlist } from "../../api/wishlistApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useAddToWishlist = () => {

    const queryClient = useQueryClient();

    const { data: user } = useCurrentUser();

    return useMutation({
        mutationFn: (productId: string) => {

            if (!user?.id) {
                throw new Error("User is not logged in");
            }

            return addToWishlist(
                user.id,
                productId
            );
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wishlist", user?.id]
            });
        }
    });
};