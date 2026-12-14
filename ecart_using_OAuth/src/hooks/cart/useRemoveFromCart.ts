import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFromCart } from "../../api/cartApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useRemoveFromCart = () => {

    const queryClient = useQueryClient();
    const { data: user } = useCurrentUser();

    return useMutation({
        mutationFn: (id: number) =>
            removeFromCart(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cart", user?.id]
            });
        }
    });
};