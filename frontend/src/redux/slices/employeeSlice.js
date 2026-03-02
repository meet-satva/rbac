import { createSlice } from "@reduxjs/toolkit";
import { fetchEmployees } from "../thunk/employee.js";
import { deleteEmployee, createEmployee, editEmp } from "../thunk/employee.js";

const employeesSlice = createSlice({
  name: "employees",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter((e) => e.id !== action.payload);
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.list.push(action.payload.newEmployee);
      })
      .addCase(editEmp.fulfilled, (state, action) => {
        const index = state.list.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      });
  },
});

export default employeesSlice.reducer;
