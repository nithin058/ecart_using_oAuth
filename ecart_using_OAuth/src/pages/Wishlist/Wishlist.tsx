import Navbar from "../../Compoenents/Navbar/Navbar";

import WishlistItem
    from "../../Compoenents/WishlistItem/WishlistItem";

import { useWishlist }
    from "../../hooks/wishlist/useWishlist";

const Wishlist = () => {

    const {
        data: wishlist,
        isLoading,
        isError
    } = useWishlist();

    if (isLoading) {
        return <h2>Loading wishlist...</h2>;
    }

    if (isError) {
        return (
            <h2>
                Failed to load wishlist.
            </h2>
        );
    }

    return (
        <>
            <Navbar />

            <main>

                <h1>
                    Wishlist
                </h1>

                {!wishlist ||
                wishlist.length === 0 ? (

                    <p>
                        Your wishlist is empty.
                    </p>

                ) : (

                    wishlist.map((item) => (
                        <WishlistItem
                            key={item.id}
                            item={item}
                        />
                    ))

                )}

            </main>
        </>
    );
};

export default Wishlist;