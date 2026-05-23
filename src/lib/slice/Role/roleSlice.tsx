import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type RoleState = {
  selected: "student" | "trainee";
};

const initialState: RoleState = {
  selected: "student",
};

export const roleSlice = createSlice({
  name: "role",
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<"student" | "trainee">) => {
      state.selected = action.payload;
    },
  },
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;
