import { createSlice } from "@reduxjs/toolkit";
import { fetchUsers } from "../asyncActions/fetchUsers";

export type User = {
  id: number;
  name: string;
  role: string;
  online: boolean;
};

type UsersStatus = "idle" | "loading" | "succeeded" | "failed";

type AppState = {
  users: User[];
  usersStatus: UsersStatus;
  usersError: string | null;
  theme: "light" | "dark";
};

const initialState: AppState = {
  users: [],
  usersStatus: "idle",
  usersError: null,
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
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.usersStatus = "loading";
        state.usersError = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.usersStatus = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.usersStatus = "failed";
        state.usersError = action.payload ?? action.error.message ?? "Could not load users.";
      });
  },
});

export const { toggleTheme } = appSlice.actions;
export const selectUsers = (state: { app: AppState }) => state.app.users;
export const selectUsersStatus = (state: { app: AppState }) => state.app.usersStatus;
export const selectUsersError = (state: { app: AppState }) => state.app.usersError;
export const selectTheme = (state: { app: AppState }) => state.app.theme;
export default appSlice.reducer;
