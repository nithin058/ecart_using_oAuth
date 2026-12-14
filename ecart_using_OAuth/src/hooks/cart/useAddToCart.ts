import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart } from "../../api/cartApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useAddToCart = () => {

    const queryClient = useQueryClient();

    const { data: user } = useCurrentUser();

    return useMutation({
        mutationFn: ({
            productId,
            quantity
        }: {
            productId: string;
            quantity: number;
        }) => {
            if (!user?.id) {
                throw new Error("User is not logged in");
            }

            return addToCart(
                user.id,
                productId,
                quantity
            );
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cart", user?.id]
            });
        }
    });
};