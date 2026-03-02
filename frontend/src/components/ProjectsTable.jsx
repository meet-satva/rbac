import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { fetchProjects, deleteProject } from "../redux/thunk/project";
import AddProject from "../pages/AddProject";
import { EditProject } from "../pages/EditProject"

const ProjectsTable = () => {
  const dispatch = useDispatch();
  const projectsState = useSelector((state) => state.projects);
  const { permissions } = useSelector((state) => state.adminauth);
  const [open, setOpen] = useState(false);
      const [edit, setEdit] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const list = Array.isArray(projectsState.list) ? projectsState.list : [];

  const canAdd = permissions.projects?.includes("add");
  const canEdit = permissions?.projects?.includes("edit");
  const canDelete = permissions?.projects?.includes("delete");

  if (projectsState.loading) return <p className="text-gray-500">Loading projects...</p>;
  if (!list.length) return <p className="text-gray-500">No projects found</p>;

  return (
    <div className="space-y-4">
      {canAdd && (
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
        >
          Add Project
        </button>
      )}
      <div className="overflow-x-auto border rounded-lg shadow-lg">
        <table className="min-w-full bg-white shadow rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-2">Project Name</th>
              <th className="text-left px-4 py-2">Description</th>
              <th className="text-left px-4 py-2">Status</th>
              {(canEdit || canDelete) && <th className="text-left px-4 py-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {list.map((proj) => (
              <tr key={proj.id} className="border-b">
                <td className="px-4 py-2">{proj.name}</td>
                <td className="px-4 py-2">{proj.description}</td>
                <td className="px-4 py-2">{proj.status}</td>
                {(canEdit || canDelete) && (
                  <td className="px-4 py-2 space-x-2">
                    {canEdit && (
                      <button className="text-blue-600 hover:underline"  onClick={() => {setEdit(true); setSelectedProject(proj)}}>Edit</button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => dispatch(deleteProject(proj.id))}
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
      <AddProject open={open} onClose={() => setOpen(false)} />

        
                 {edit && (
                        <EditProject
                          emp={selectedProject}
                          open={edit}
                          onClose={() => setEdit(false)}
                        />
                      )}
    </div>
  );
};

export default ProjectsTable;