// src/types/Cart.ts

export interface CartItem {
    id: number;
    userId: number;
    productId: string;
    quantity: number;
    addedAt: string;
}