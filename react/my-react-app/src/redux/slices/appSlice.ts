import { createSlice } from "@reduxjs/toolkit";

export type User = {
  id: number;
  name: string;
  role: string;
  online: boolean;
};

type AppState = {
  users: User[];
  theme: "light" | "dark";
};

const initialState: AppState = {
  users: [
    { id: 1, name: "Анна Коваленко", role: "Дизайнер", online: true },
    { id: 2, name: "Максим Шевченко", role: "Розробник", online: false },
    { id: 3, name: "Олена Бондар", role: "Менеджерка", online: true },
  ],
  theme: "light",
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme } = appSlice.actions;
export const selectUsers = (state: { app: AppState }) => state.app.users;
export const selectTheme = (state: { app: AppState }) => state.app.theme;
export default appSlice.reducer;
