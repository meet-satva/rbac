import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/axios.js";


export const fetchEmployees = createAsyncThunk(
  "employees/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/employees");
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue("Failed to fetch employees");
    }
  }
);

export const deleteEmployee = createAsyncThunk(
    "employees/delete",
    async (id, thunkAPI) => {
      try {
        const res = await api.delete(`/employees/${id}`);
        return res.data;
      } catch  {
        return thunkAPI.rejectWithValue("Failed to delete user");
      }
    }
);

export const createEmployee = createAsyncThunk(
  "employees/create",
  async (data, thunkAPI) => {
    try {
      const res = await api.post(
        `/create/employee`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      return res.data; 
    } catch {
      return thunkAPI.rejectWithValue("Create employee failed");
    }
  }
);

export const editEmp = createAsyncThunk(
  "employee/edit",
  async ({ id, data }) => {
    
    const res = await api.patch(`/employees/${id}`, {
    department: data.department,
    designation: data.designation
  });
    return res.data;
  }
);