import { createSlice } from "@reduxjs/toolkit";
import { fetchProjects } from "../thunk/project.js";
import { deleteProject, createProject } from "../thunk/project.js";

const projectsSlice = createSlice({
  name: "projects",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.list = state.list.filter((p) => p.id !== action.payload);
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.list.push(action.payload.newProject);
      });
  },
});

export default projectsSlice.reducer;
