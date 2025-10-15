import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/counter.slice";
import favoritesSlice from "../slices/favorites.slice";
import languageSlice from "../slices/language.slice";
import positionSlice from "../slices/position.slice";
import randomSlice from "../slices/random.slice";
import viewModeSlice from "../slices/viewMode.slice";

// Khởi tạo store cho toàn bộ ứng dụng
const store = configureStore({
  reducer: {
    counter: counterSlice,
    random: randomSlice,
    position: positionSlice,
    viewMode: viewModeSlice,
    favorites: favoritesSlice,
    language: languageSlice,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;