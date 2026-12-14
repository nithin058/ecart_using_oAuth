import { Link } from "react-router-dom";

import { useProducts } from "../../hooks/products/useProducts";
import { useCategories } from "../../hooks/categories/useCategories";

import ProductCard from "../../Compoenents/ProductCard/ProductCard";
import CategoryCard from "../../Compoenents/CategoryCard/CategoryCard";

import Navbar from "../../Compoenents/Navbar/Navbar";

import "./Home.css";

const Home = () => {

    const {
        data: products,
        isLoading: productsLoading
    } = useProducts();

    const {
        data: categories,
        isLoading: categoriesLoading
    } = useCategories();

    return (
        <>
            <Navbar />

            <main className="home-page">

                <h1>
                    Welcome to E-Cart
                </h1>

                <section className="home-section">

                    <h2>
                        Categories
                    </h2>

                    {categoriesLoading ? (
                        <p>
                            Loading categories...
                        </p>
                    ) : (
                        <div className="category-grid">

                            {categories?.map(
                                (category) => (
                                    <CategoryCard
                                        key={category.id}
                                        category={category}
                                    />
                                )
                            )}

                        </div>
                    )}

                </section>

                <section className="home-section">

                    <h2>
                        Products
                    </h2>

                    {productsLoading ? (
                        <p>
                            Loading products...
                        </p>
                    ) : (
                        <div className="product-grid">

                            {products?.map(
                                (product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                )
                            )}

                        </div>
                    )}

                </section>

                <section className="home-section">

                    <Link to="/products">
                        View All Products
                    </Link>

                </section>

            </main>
        </>
    );
};

export default Home;