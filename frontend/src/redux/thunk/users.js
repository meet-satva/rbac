import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/axios.js";

export const fetchUsers = createAsyncThunk(
  "users/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/users");
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue("Failed to fetch users");
    }
  }
);

export const deleteUsers = createAsyncThunk(
    "users/delete",
    async (id, thunkAPI) => {
      try {
        const res = await api.delete(`/users/${id}`);
        return res.data;
      } catch {
        return thunkAPI.rejectWithValue("Failed to delete user");
      }
    }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (data) => {
    const res = await api.post(`/create/user`,data);
    return res.data;
  }
);

export const editUser = createAsyncThunk(
  "users/edit",
  async ({ id, data }) => {
    
      const res = await api.patch(`/users/${id}`, {
    name: data.name,
    role: data.role
  });
    return res.data;
  }
);