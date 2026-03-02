import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { deleteUsers, fetchUsers } from "../redux/thunk/users";
import AddUserForm from "../pages/AddUserForm";
import PermissionMatrix from "../components/PermissionMatrix";
import { EditUser } from "../pages/EditUser";

const UsersTable = () => {
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [permissionOpen, setPermissionOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const role = localStorage.getItem("role");
  const permissions = JSON.parse(localStorage.getItem("permissions") || "{}");

  const canAdd = permissions?.users?.includes("add");
  const canEdit = permissions?.users?.includes("edit");
  const canDelete = permissions?.users?.includes("delete");

  useEffect(() => {
    const loadUsers = async () => {
      const res = await dispatch(fetchUsers());
      if (res?.payload) setUsers(res.payload);
    };
    loadUsers();
  }, [dispatch]);

  const handleDelete = async (id) => {
    await dispatch(deleteUsers(id));
    const res = await dispatch(fetchUsers());
    if (res?.payload) setUsers(res.payload);
  };

  return (
    <div className="p-4">
      {canAdd && (
        <button
          onClick={() => setOpen(true)}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Add User
        </button>
      )}

      <div className="overflow-x-auto border rounded-lg shadow-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Role</th>
              {(canEdit || canDelete) && (
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700 uppercase">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-gray-800">{user.name}</td>
                  <td className="px-6 py-4 text-gray-800">{user.email}</td>
                  <td className="px-6 py-4 text-gray-800">{user.role}</td>
                  {(canEdit || canDelete) && (
                    <td className="px-6 py-4 text-center space-x-2">
                      {canEdit && (
                        <button className="text-blue-600 hover:underline" onClick={() => {setEdit(true); setSelectedUser(user)}}>
                          Edit</button>
                      )}
                      {canDelete && (
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      )}
                  
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AddUserForm open={open} onClose={() => setOpen(false)} />
      {permissionOpen && (
        <PermissionMatrix
          user={role}
          onClose={() => setPermissionOpen(false)}
        />
      )}

      {edit && (
        <EditUser
          user={selectedUser}
          open={edit}
          onClose={() => setEdit(false)}
        />
      )}
    </div>
  );
};

export default UsersTable;