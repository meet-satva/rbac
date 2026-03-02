import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { fetchEmployees, deleteEmployee } from "../redux/thunk/employee";
import AddEmployeeModal from "../pages/AddExployee";
import { EditEmployee } from "../pages/EditEmployee";


const EmployeesTable = () => {
  const dispatch = useDispatch();
  const employeesState = useSelector((state) => state.employees);
  const { permissions } = useSelector((state) => state.adminauth);
  const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const list = Array.isArray(employeesState.list) ? employeesState.list : [];

  const canAdd = permissions.employees?.includes("add");
  const canEdit = permissions?.employees?.includes("edit");
  const canDelete = permissions?.employees?.includes("delete");

  if (employeesState.loading) return <p className="text-gray-500">Loading employees...</p>;
  if (!list.length) return <p className="text-gray-500">No employees found</p>;

  return (
    <div className="space-y-4">
      {canAdd && (
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
        >
          Add Employee
        </button>
      )}
      <div className="overflow-x-auto border rounded-lg shadow-lg">
        <table className="min-w-full bg-white shadow rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-2">Name</th>
              <th className="text-left px-4 py-2">Email</th>
              <th className="text-left px-4 py-2">Department</th>
                   <th className="text-left px-4 py-2">Designation</th>
              {(canEdit || canDelete) && <th className="text-left px-4 py-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {list.map((emp) => (
              <tr key={emp.id} className="border-b">
                <td className="px-4 py-2">{emp.name}</td>
                <td className="px-4 py-2">{emp.email}</td>
                <td className="px-4 py-2">{emp.department}</td>
                  <td className="px-4 py-2">{emp.designation}</td>
                {(canEdit || canDelete) && (
                  <td className="px-4 py-2 space-x-2">
                    {canEdit && (
                      <button className="text-blue-600 hover:underline"  onClick={() => {setEdit(true); setSelectedUser(emp)}}>Edit</button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => dispatch(deleteEmployee(emp.id))}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddEmployeeModal open={open} onClose={() => setOpen(false)} />

         {edit && (
                <EditEmployee
                  emp={selectedUser}
                  open={edit}
                  onClose={() => setEdit(false)}
                />
              )}
    </div>
  );
};

export default EmployeesTable;