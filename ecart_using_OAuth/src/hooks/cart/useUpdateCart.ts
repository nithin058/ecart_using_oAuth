import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCart } from "../../api/cartApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useUpdateCart = () => {

    const queryClient = useQueryClient();
    const { data: user } = useCurrentUser();

    return useMutation({
        mutationFn: ({
            id,
            quantity
        }: {
            id: number;
            quantity: number;
        }) =>
            updateCart(id, quantity),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cart", user?.id]
            });
        }
    });
};