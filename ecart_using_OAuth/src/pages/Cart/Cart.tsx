import Navbar from "../../Compoenents/Navbar/Navbar";
import CartItem from "../../Compoenents/CartItem/CartItem";

import { useCart } from "../../hooks/cart/useCart";

const Cart = () => {

    const {
        data: cart,
        isLoading,
        isError
    } = useCart();

    if (isLoading) {
        return <h2>Loading cart...</h2>;
    }

    if (isError) {
        return <h2>Failed to load cart.</h2>;
    }

    return (
        <>
            <Navbar />

            <main>

                <h1>Your Cart</h1>

                {!cart || cart.length === 0 ? (

                    <p>
                        Your cart is empty.
                    </p>

                ) : (

                    cart.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                        />
                    ))

                )}

            </main>
        </>
    );
};

export default Cart;