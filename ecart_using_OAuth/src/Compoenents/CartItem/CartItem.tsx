import type { CartItem as CartItemType } from "../../types/CartItem";

import { useUpdateCart } from "../../hooks/cart/useUpdateCart";
import { useRemoveFromCart } from "../../hooks/cart/useRemoveFromCart";

import "./CartItem.css";

interface Props {
    item: CartItemType;
}

const CartItem = ({ item }: Props) => {

    const updateCart = useUpdateCart();

    const removeCart = useRemoveFromCart();

    const increaseQuantity = () => {

        updateCart.mutate({
            id: item.id,
            quantity: item.quantity + 1
        });
    };

    const decreaseQuantity = () => {

        if (item.quantity <= 1) {
            return;
        }

        updateCart.mutate({
            id: item.id,
            quantity: item.quantity - 1
        });
    };

    return (
        <div className="cart-item">

            <div>
                <strong>
                    Product ID:
                </strong>

                <span>
                    {" "}{item.productId}
                </span>
            </div>

            <div className="cart-item-quantity">

                <button
                    onClick={decreaseQuantity}
                    disabled={updateCart.isPending}
                >
                    -
                </button>

                <span>
                    {item.quantity}
                </span>

                <button
                    onClick={increaseQuantity}
                    disabled={updateCart.isPending}
                >
                    +
                </button>

            </div>

            <button
                onClick={() =>
                    removeCart.mutate(item.id)
                }
                disabled={removeCart.isPending}
            >
                {removeCart.isPending
                    ? "Removing..."
                    : "Remove"}
            </button>

        </div>
    );
};

export default CartItem;