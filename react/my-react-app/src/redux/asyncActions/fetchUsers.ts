import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { User } from "../slices/appSlice";

type ApiUser = {
  id: number;
  name: string;
  company: { name: string };
};

export const fetchUsers = createAsyncThunk<User[], void, { rejectValue: string; state: RootState }>(
  "app/fetchUsers",
  async (_, { rejectWithValue, signal }) => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users", { signal });
      if (!response.ok) {
        return rejectWithValue(`Could not load users (HTTP ${response.status}).`);
      }

      const apiUsers: ApiUser[] = await response.json();
      return apiUsers.map((user) => ({
        id: user.id,
        name: user.name,
        role: user.company.name,
        // JSONPlaceholder has no presence field; alternate values for this UI demo.
        online: user.id % 2 === 1,
      }));
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw error;
      }
      return rejectWithValue(error instanceof Error ? error.message : "Could not load users.");
    }
  },
  {
    condition: (_, { getState }) => {
      const status = getState().app.usersStatus;
      return status === "idle" || status === "failed";
    },
  },
);
