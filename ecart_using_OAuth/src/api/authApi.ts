import api from "./axiosInstance";
import type { User } from "../types/User";

export const getCurrentUser = async (): Promise<User> => {
    const response = await api.get("/api/auth/me");

    return response.data;
};

export const logout = async () => {
    const response = await api.post("/logout");

    return response.data;
};