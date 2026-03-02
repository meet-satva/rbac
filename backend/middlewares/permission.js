const methods = {
  GET: "view",
  POST: "add",
  PUT: "edit",
  PATCH: "edit",
  DELETE: "delete"
};

export const permission = (req, res, next) => {

  if (req.path === "/login") {
    return next();
  }

  const action = methods[req.method];
  const resource = req.originalUrl.split("/")[1];

  if (!action || !resource) {
    return res.status(400).json({ message: "Invalid Request" });
  }

  const allowedModules = ["users", "employees", "projects", "roles_permissions"];
  if (!allowedModules.includes(resource)) {
    return next();
  }

  const { role } = req.user;

  const rolePermissions = req.db
    .get("roles_permissions")
    .find({ role })
    .value();

  if (!rolePermissions) {
    return res.status(404).json({ message: "Role Not Found" });
  }

  const allowedActions = rolePermissions.permissions[resource];

  if (!allowedActions || !allowedActions.includes(action)) {
    return res.status(403).json({ message: "Access Denied" });
  }

  next();
};