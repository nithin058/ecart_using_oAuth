import { useQuery } from "@tanstack/react-query";
import { getWishlist } from "../../api/wishlistApi";
import { useCurrentUser } from "../auth/useCurrentUser";

export const useWishlist = () => {

    const { data: user } = useCurrentUser();

    return useQuery({
        queryKey: ["wishlist", user?.id],
        queryFn: () => getWishlist(user!.id),
        enabled: !!user?.id
    });
};