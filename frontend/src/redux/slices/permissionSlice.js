
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/axios.js";

export const fetchRolesPermissions = createAsyncThunk(
  "permissions/fetchRolesPermissions",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`/roles_permissions`);
      return res.data;
    } catch (err) {
      return rejectWithValue("Failed to fetch roles permissions");
    }
  }
);

export const updateRolePermissions = createAsyncThunk(
  "permissions/updateRolePermissions",
  async ({ role, permissions }, { rejectWithValue }) => {
    try {
      const res = await api.get(
        `/roles_permissions?role=${role}`
      );

      const roleData = res.data[0];

      if (!roleData) {
        return rejectWithValue("Role not found");
      }

      const updated = await api.patch(
        `/roles_permissions/${roleData.id}`,
        { permissions }
      );

      return updated.data;
    } catch (err) {
      return rejectWithValue("Failed to update role permissions");
    }
  }
);

const initialState = {
  roles: {},
  loading: false,
  error: null
};

const permissionsSlice = createSlice({
  name: "permissions",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchRolesPermissions.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRolesPermissions.fulfilled, (state, action) => {
        state.loading = false;
        const formatted = {};
        action.payload.forEach(item => {
          formatted[item.role] = item.permissions;
        });
        state.roles = formatted;
        localStorage.setItem(
          "roles_permissions",
          JSON.stringify(formatted)
        );
      })
      .addCase(fetchRolesPermissions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateRolePermissions.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateRolePermissions.fulfilled, (state, action) => {
        state.loading = false;
        state.roles[action.payload.role] =
          action.payload.permissions;
        localStorage.setItem(
          "roles_permissions",
          JSON.stringify(state.roles)
        );
      })
      .addCase(updateRolePermissions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default permissionsSlice.reducer;