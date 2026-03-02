import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { fetchUsers } from "../redux/thunk/users";
import { fetchEmployees } from "../redux/thunk/employee";
import { fetchProjects } from "../redux/thunk/project";
import UsersTable from "../components/UsersTable";
import EmployeesTable from "../components/EmployeesTable";
import ProjectsTable from "../components/ProjectsTable";
import Logout from "../components/Logout";
import PermissionMatrix from "../components/PermissionMatrix";

export const Dashboard = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("users");


  const token = useSelector((state) => state.adminauth.token);
  const rehydrated = useSelector((state) => state._persist?.rehydrated);

  useEffect(() => {
    if (!rehydrated) return;
    if (activeTab === "users") dispatch(fetchUsers());
    if (activeTab === "employees") dispatch(fetchEmployees());
    if (activeTab === "projects") dispatch(fetchProjects());
  }, [activeTab, dispatch, rehydrated]);

  const localPersist = localStorage.getItem("persist:root");
  const localRole = localStorage.getItem("role");
  const localPermissions = JSON.parse(localStorage.getItem("permissions") || "{}");

  if (!rehydrated) return null;
  if (!localPersist || !token) return <Navigate to="/login" replace />;

  const role = localRole;
  const permissions = localPermissions;

  return (
    <div className="p-8 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Welcome, {role}</h1>
        <Logout />
      </div>

      <div className="flex gap-4 mb-6">
        {permissions.users?.includes("view") && (
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 rounded font-medium ${
              activeTab === "users" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
            } hover:bg-blue-500 transition`}
          >
            Users
          </button>
        )}
        {permissions.employees?.includes("view") && (
          <button
            onClick={() => setActiveTab("employees")}
            className={`px-4 py-2 rounded font-medium ${
              activeTab === "employees" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
            } hover:bg-blue-500 transition`}
          >
            Employees
          </button>
        )}
        {permissions.projects?.includes("view") && (
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2 rounded font-medium ${
              activeTab === "projects" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
            } hover:bg-blue-500 transition`}
          >
            Projects
          </button>
        )}
      </div>

      <div className="mb-6">
        {activeTab === "users" && <UsersTable />}
        {activeTab === "employees" && <EmployeesTable />}
        {activeTab === "projects" && <ProjectsTable />}
      </div>



      {activeTab === "users" && role === "Admin" && (
        <PermissionMatrix />
      )}
    </div>
  );
};