import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ViewMode = "list" | "grid";

type InitialState = {
    mode: ViewMode;
};

const initialState: InitialState = {
    mode: "list",
};

const viewModeSlice = createSlice({
    name: "viewMode",
    initialState,
    reducers: {
        setViewMode(state, action: PayloadAction<ViewMode>) {
            state.mode = action.payload;
        },
        toggleViewMode(state) {
            state.mode = state.mode === "list" ? "grid" : "list";
        },
    },
});

export const { setViewMode, toggleViewMode } = viewModeSlice.actions;
export default viewModeSlice.reducer;