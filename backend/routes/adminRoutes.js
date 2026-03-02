import { createUser, editUser, deleteUser, createEmployee, editEmployee, deleteEmployee, createProject, editProject, deleteProject, updateRolePermissions } from "../controllers/admin.js";


export const adminRoutes = (server, router) => {
    // user CURD
    server.post("/create/user", createUser(router));
    server.patch("/users/:id", editUser(router));
    server.delete("/users/:id", deleteUser(router));

    // Employee CURD
    server.post("/create/employee", createEmployee(router));
    server.patch("/employees/:id", editEmployee(router));
    server.delete("/employees/:id", deleteEmployee(router));

    // Project CURD
    server.post("/create/project", createProject(router));
    server.patch("/projects/:id", editProject(router));
    server.delete("/projects/:id", deleteProject(router));

    // Update permissions
    server.post("/roles_permissions/:role", updateRolePermissions(router))
}