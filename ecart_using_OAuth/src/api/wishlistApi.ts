import axiosInstance from "./axiosInstance";

export const getWishlist = async (userId: number) => {
    const response = await axiosInstance.get(
        `/api/wishlist/${userId}`
    );

    return response.data;
};

export const addToWishlist = async (
    userId: number,
    productId: string
) => {
    const response = await axiosInstance.post(
        "/api/wishlist",
        null,
        {
            params: {
                userId,
                productId
            }
        }
    );

    return response.data;
};

export const removeFromWishlist = async (id: number) => {
    const response = await axiosInstance.delete(
        `/api/wishlist/${id}`
    );

    return response.data;
};