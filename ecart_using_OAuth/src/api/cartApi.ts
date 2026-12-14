import axiosInstance from "./axiosInstance";

export const getCart = async (userId: number) => {
    const response = await axiosInstance.get(
        `/api/cart/${userId}`
    );

    return response.data;
};

export const addToCart = async (
    userId: number,
    productId: string,
    quantity: number
) => {
    const response = await axiosInstance.post(
        "/api/cart",
        null,
        {
            params: {
                userId,
                productId,
                quantity
            }
        }
    );

    return response.data;
};

export const updateCart = async (
    id: number,
    quantity: number
) => {
    const response = await axiosInstance.put(
        `/api/cart/${id}`,
        null,
        {
            params: {
                quantity
            }
        }
    );

    return response.data;
};

export const removeFromCart = async (id: number) => {
    const response = await axiosInstance.delete(
        `/api/cart/${id}`
    );

    return response.data;
};