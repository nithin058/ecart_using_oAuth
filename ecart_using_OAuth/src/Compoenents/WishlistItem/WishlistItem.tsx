import type {
    WishlistItem as WishlistItemType
} from "../../types/WishlistItem";

import {
    useRemoveFromWishlist
} from "../../hooks/wishlist/useRemoveFromWishlist";

import "./WishlistItem.css";

interface Props {
    item: WishlistItemType;
}

const WishlistItem = ({ item }: Props) => {

    const removeWishlist =
        useRemoveFromWishlist();

    return (
        <div className="wishlist-item">

            <div>
                <strong>
                    Product ID:
                </strong>

                <span>
                    {" "}{item.productId}
                </span>
            </div>

            <button
                onClick={() =>
                    removeWishlist.mutate(item.id)
                }
                disabled={removeWishlist.isPending}
            >
                {removeWishlist.isPending
                    ? "Removing..."
                    : "Remove"}
            </button>

        </div>
    );
};

export default WishlistItem;