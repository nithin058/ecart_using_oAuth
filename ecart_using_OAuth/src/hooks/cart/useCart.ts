import { useQuery } from "@tanstack/react-query";
import { getCart } from "../../api/cartApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useCart = () => {

    const { data: user } = useCurrentUser();

    return useQuery({
        queryKey: ["cart", user?.id],
        queryFn: () => getCart(user!.id),
        enabled: !!user?.id
    });
};