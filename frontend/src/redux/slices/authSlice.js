import { createSlice } from "@reduxjs/toolkit";
import { adminLogin } from "../thunk/login";
import { updateRolePermissions } from "../thunk/login";

const initialState = {
  email: null,
  token: null,
  role: null,
  permissions: {},
  loading: false,
  error: null,
};

const adminLoginSlice = createSlice({
  name: "adminauth",
  initialState,
  reducers: {
    logOut: (state) => {
      state.email = null;
      state.role = null;
      state.token = null;
      state.permissions = {};
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("permissions");
      localStorage.removeItem("email");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.role = action.payload.role;
        state.permissions = action.payload.permissions;
        state.email = action.payload.email;
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.permissions = {};
      })
      .addCase(updateRolePermissions.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.role = action.payload;
      })
      .addCase(updateRolePermissions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { logOut } = adminLoginSlice.actions;
export default adminLoginSlice.reducer;
