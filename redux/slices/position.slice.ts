import { createPosition, getAllPosition, getPositionByIdApi } from "@/apis/position.api";
import { Position } from "@/types";
import { createSlice } from "@reduxjs/toolkit";

type InitialState = {
    data: Position[];
    status: "ILDE" | "PENDING" | "FULFILLED" | "FAILED";
    current?: Position | null;
    currentStatus?: "ILDE" | "PENDING" | "FULFILLED" | "FAILED";
    error: string | undefined;
};

const initialState: InitialState = {
    data: [],
    status: "ILDE",
    current: null,
    currentStatus: "ILDE",
    error: undefined,
};

const positionSlice = createSlice({
    name: "position",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(getAllPosition.pending, (state) => {
            // Cập nhật lại giá trị của state
            state.status = "PENDING";
        });

        builder.addCase(getAllPosition.fulfilled, (state, action) => {
            state.status = "FULFILLED";
            state.data = action.payload.data;
        });

        builder.addCase(getAllPosition.rejected, (state, action) => {
            state.status = "FAILED";
            state.error = action.error.message;
        });

        builder.addCase(getPositionByIdApi.pending, (state) => {
            state.currentStatus = "PENDING";
        });

        builder.addCase(getPositionByIdApi.fulfilled, (state, action) => {
            state.currentStatus = "FULFILLED";
            state.current = action.payload.data;
        });

        builder.addCase(getPositionByIdApi.rejected, (state, action) => {
            state.currentStatus = "FAILED";
            state.error = action.error.message;
        });

        builder.addCase(createPosition.fulfilled, (state, action) => {
            // API returns created resource in action.payload.data
            const newPos = action.payload.data;
            if (newPos) {
                state.data = [...state.data, newPos];
            }
        });
    },
});

export default positionSlice.reducer;