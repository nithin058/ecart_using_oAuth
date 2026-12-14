export const queryKeys = {
    currentUser: ["currentUser"],

    products: ["products"],

    product: (id: string) => ["products", id],

    categories: ["categories"],

    cart: ["cart"],

    wishlist: ["wishlist"]
};