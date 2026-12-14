import { useParams, Link } from "react-router-dom";

import Navbar from "../../Compoenents/Navbar/Navbar";

import { useProduct }
    from "../../hooks/products/useProduct";

const ProductDetails = () => {

    const { id } = useParams();

    const {
        data: product,
        isLoading,
        isError
    } = useProduct(id ?? "");

    if (isLoading) {
        return <h2>Loading product...</h2>;
    }

    if (isError || !product) {
        return (
            <div>
                <h2>
                    Product not found.
                </h2>

                <Link to="/products">
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <>
            <Navbar />

            <main>

                <h1>
                    {product.name}
                </h1>

                <p>
                    Brand: {product.brand}
                </p>

                <p>
                    Category: {product.category}
                </p>

                <p>
                    Subcategory: {product.subcategory}
                </p>

                <p>
                    Type: {product.type}
                </p>

                <p>
                    Neck Type: {product.neckType}
                </p>

                <p>
                    Price: ₹{product.price}
                </p>

                <p>
                    Stock: {product.stock}
                </p>

                <Link to="/products">
                    Back to Products
                </Link>

            </main>
        </>
    );
};

export default ProductDetails;