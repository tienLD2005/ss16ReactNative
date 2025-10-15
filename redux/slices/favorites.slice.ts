import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Account = {
    id: number;
    userName: string;
    favorite: boolean;
};

type InitialState = {
    accounts: Account[];
};

const initialState: InitialState = {
    accounts: [
        { id: 1, userName: "Nguyễn Văn A", favorite: true },
        { id: 2, userName: "Nguyễn Văn B", favorite: true },
        { id: 3, userName: "Nguyễn Văn C", favorite: false },
        { id: 4, userName: "Nguyễn Văn D", favorite: false },
        { id: 5, userName: "Trần Thị E", favorite: false },
    ],
};

const favoritesSlice = createSlice({
    name: "favorites",
    initialState,
    reducers: {
        toggleFavorite(state, action: PayloadAction<number>) {
            const id = action.payload;
            const idx = state.accounts.findIndex((a) => a.id === id);
            if (idx >= 0) state.accounts[idx].favorite = !state.accounts[idx].favorite;
        },
    },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;