import axiosInstance from "@/utils/axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

// Gọi API lấy danh sách vị trí
export const getAllPosition = createAsyncThunk(
    "position/getAllPosition",
    async () => {
        const response = await axiosInstance.get("positions");

        console.log("Response: ", response);

        return response.data;
    }
);

export const getPositionByIdApi = createAsyncThunk(
    "position/getPositionById",
    async (id: number) => {
        const response = await axiosInstance.get(`positions/${id}`);
        return response.data;
    }
);

export const createPosition = createAsyncThunk(
    "position/createPosition",
    async (payload: { positionName: string; description: string; positionStatus: string }) => {
        const response = await axiosInstance.post(`positions`, payload);
        return response.data;
    }
);