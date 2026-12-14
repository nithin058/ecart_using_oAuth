import type { Product } from "../types/Product";
import api from "./axiosInstance";

export const getProducts=async ():Promise<Product[]>=>{
const response=await api.get("/api/products");
return response.data;
}

export const getProduct=async(id:string):Promise<Product>=>{
    const response=await api.get(`api/products/${id}`);
    return response.data;
}