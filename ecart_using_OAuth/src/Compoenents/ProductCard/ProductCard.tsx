import type { Product } from "../../types/Product";

import { useAddToCart } from "../../hooks/cart/useAddToCart";
import { useAddToWishlist } from "../../hooks/wishlist/useAddToWishlist";

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {

    const addToCart = useAddToCart();
    const addToWishlist = useAddToWishlist();

    const handleAddToCart = () => {

        addToCart.mutate({
            productId: product.id,
            quantity: 1
        });

    };

    const handleWishlist = () => {

        addToWishlist.mutate(product.id);

    };

    return (
        <div className="product-card">

            <h3>{product.name}</h3>

            <p>
                Brand: {product.brand}
            </p>

            <p>
                Category: {product.category}
            </p>

            <p>
                ₹{product.price}
            </p>

            <p>
                Stock: {product.stock}
            </p>

            <button
                onClick={handleAddToCart}
                disabled={addToCart.isPending}
            >
                {addToCart.isPending
                    ? "Adding..."
                    : "Add to Cart"}
            </button>

            <button
                onClick={handleWishlist}
                disabled={addToWishlist.isPending}
            >
                {addToWishlist.isPending
                    ? "Adding..."
                    : "♡ Wishlist"}
            </button>

        </div>
    );
};

export default ProductCard;