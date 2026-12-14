import ProductCard
    from "../../Compoenents/ProductCard/ProductCard";

import Navbar
    from "../../Compoenents/Navbar/Navbar";

import { useProducts }
    from "../../hooks/products/useProducts";

import "./Products.css";

const Products = () => {

    const {
        data: products,
        isLoading,
        isError
    } = useProducts();

    if (isLoading) {
        return <h2>Loading products...</h2>;
    }

    if (isError) {
        return <h2>Failed to load products.</h2>;
    }

    return (
        <>
            <Navbar />

            <main className="products-page">

                <h1>
                    All Products
                </h1>

                <div className="products-grid">

                    {products?.map(
                        (product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        )
                    )}

                </div>

            </main>
        </>
    );
};

export default Products;