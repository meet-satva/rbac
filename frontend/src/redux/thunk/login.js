import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const adminLogin = createAsyncThunk(
  "admin/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { email, password });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("permissions", JSON.stringify(response.data.permissions));
      localStorage.setItem("email", response.data.email);

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || "Login Failed"
      );
    }
  }
);


export const updateRolePermissions = createAsyncThunk(
  "roles/updatePermissions",
  async ({ role, permissions }, { rejectWithValue }) => {
    try {
 
      const token = localStorage.getItem("token");

      const response = await axios.put(
        `${API_URL}/roles_permissions/${role}`, 
        { permissions },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (err) {

      return rejectWithValue(
        err.response?.data?.message || err.message || "Failed to update role"
      );
    }
  }
);