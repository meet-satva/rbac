import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/axios.js";

export const fetchProjects = createAsyncThunk(
  "projects/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/projects");
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue("Failed to fetch projects");
    }
  }
);

export const deleteProject = createAsyncThunk(
    "project/delete",
    async (id, thunkAPI) => {
      try {
        const res = await api.delete(`/projects/${id}`);
        return res.data;
      } catch {
        return thunkAPI.rejectWithValue("Failed to delete user");
      }
    }
);

export const createProject = createAsyncThunk(
  "projects/create",
  async (data, thunkAPI) => {
    try {
      const res = await api.post(
        `/create/project`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      return res.data; 
    } catch  {
      return thunkAPI.rejectWithValue("Create project failed");
    }
  }
);

export const  editProject = createAsyncThunk(
  "project/edit",
  async ({ id, data }) => {
    
    const res = await api.patch(`/projects/${id}`, {
    department: data.department,
    designation: data.designation
  });
    return res.data;
  }
);