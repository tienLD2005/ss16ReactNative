import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Lang = "en" | "vi";

type InitialState = {
    lang: Lang;
};

const initialState: InitialState = { lang: "en" };

const languageSlice = createSlice({
    name: "language",
    initialState,
    reducers: {
        setLanguage(state, action: PayloadAction<Lang>) {
            state.lang = action.payload;
        },
        toggleLanguage(state) {
            state.lang = state.lang === "en" ? "vi" : "en";
        },
    },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;