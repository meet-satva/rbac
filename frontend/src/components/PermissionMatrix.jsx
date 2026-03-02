import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRolesPermissions, updateRolePermissions } from "../redux/slices/permissionSlice";

const modules = ["users", "employees", "projects", "roles"];
const roles = ["Admin", "HR", "Supervisor", "Manager"];
const actions = ["view", "add", "edit", "delete"];

const PermissionMatrix = () => {
  const dispatch = useDispatch();
  const { roles: permissions } = useSelector(state => state.permissions);

  useEffect(() => {
    dispatch(fetchRolesPermissions());
  }, [dispatch]);

  const handleCheck = (role, module, action) => {
    if (role === "Admin") return;

    const current = new Set(
      permissions?.[role]?.[module] || []
    );

    if (current.has(action)) {
      current.delete(action);
    } else {
      current.add(action);
    }

    const updatedPermissions = {
      ...permissions[role],
      [module]: Array.from(current)
    };

    dispatch(
      updateRolePermissions({
        role,
        permissions: updatedPermissions
      })
    );
  };

  return (
    <div className="overflow-auto ml-40 mr-40 mb-40 border rounded-lg shadow-lg bg-white">
      <table className="min-w-full table-auto border-collapse">
        <thead className="bg-blue-100 sticky top-0">
          <tr>
            <th className="px-6 py-3 border-b-2 border-blue-300 text-left text-sm font-semibold text-blue-800 uppercase">
              Module
            </th>
            {roles.map(role => (
              <th
                key={role}
                className={`px-6 py-3 border-b-2 border-blue-300 text-center text-sm font-semibold uppercase ${
                  role === "Admin" ? "text-yellow-600" : "text-blue-800"
                }`}
              >
                {role}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {modules.map(module => (
            <tr
              key={module}
              className="even:bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <td className="px-6 py-4 border font-medium text-gray-700">{module}</td>
              {roles.map(role => (
                <td key={role} className="px-6 py-4 border text-center">
                  <div className="flex flex-col items-center gap-2">
                    {actions.map(action => (
                      <label
                        key={action}
                        className={`flex items-center space-x-2 cursor-pointer ${
                          role === "Admin" ? "opacity-60 cursor-not-allowed" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={
                            permissions?.[role]?.[module]?.includes(action) || false
                          }
                          disabled={role === "Admin"}
                          onChange={() => handleCheck(role, module, action)}
                          className={`w-5 h-5 rounded transition-colors border-gray-300 focus:ring-2 focus:ring-offset-1 focus:ring-indigo-300`}
                        />
                        <span className="text-sm capitalize">{action}</span>
                      </label>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PermissionMatrix;