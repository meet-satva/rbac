import bcrypt from "bcryptjs";

// User creation
export const createUser = (router) => async(req,res) => {
    const { name, email, password, role } = req.body;

    if(!name || !email || !password || !role) {
        return res.status(400).json({message: "All fields are required"});
    }

    const existUser = router.db.get("users").find({email}).value();
    
    if(existUser){
        return res.status(400).json({message: "User Already Exist"});
    }

       const rolePermissions = router.db.get("roles_permissions").find({ role }).get("permissions").value() || {};

    if(!rolePermissions) {
        return res.status(400).json({message: "Invalid Role"});
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: await bcrypt.hash(password,10),
        role: role,
        permissions: rolePermissions
    }

    router.db.get("users").push(newUser).write();

    res.status(201).json({message: "User Created Successfully", newUser });
}

export const editUser = (router) => async(req,res) => {
    const id =  Number(req.params.id);
    const {name, role} = req.body;
    
    const user = router.db.get("users").find({id}).value();

    if(!user) {
        return res.status(400).json({message: "User Not Found"});
    }

    const updatedUser  = {
        ...router.db.get("users").find({id}).value(),
        name: name,
        role: role,
    }

    router.db.get("users").find({id: id}).assign(updatedUser).write();

    return res.status(200).json({message: "User Updated Successfully"});
}

export const deleteUser = (router) => async(req,res) => {
    const id = Number(req.params.id);
    console.log(id);
    
    const user = router.db.get("users").find({id}).value();

    if(!user) {
        return res.status(400).json({message: "User Not Found"});
    }

    router.db.get("users").remove(user).write();

    return res.status(200).json({message: "User Deleted Successfully"});

}


// Employee creation
export const createEmployee = (router) => async(req,res) => {
    const { name, email, department, designation } = req.body;

    if(!name || !email || !department || !designation) {
        return res.status(400).json({message: "All fields are required"});
    }

    const existEmployee = router.db.get("employees").find({email}).value();
    
    if(existEmployee){
        return res.status(400).json({message: "Employees Already Exist"});
    }

    const newEmployee = {
        id: Date.now(),
        name: name,
        email: email,
        department: department,
        designation: designation,
    }

    router.db.get("employees").push(newEmployee).write();

    res.status(201).json({message: "Employee Created Successfully", newEmployee });
}

export const editEmployee = (router) => async(req,res) => {
    const id =  Number(req.params.id);
    const {department, designation} = req.body;
    
    const employee = router.db.get("employees").find({id}).value();

    if(!employee) {
        return res.status(400).json({message: "Employee Not Found"});
    }

    const updatedUser  = {
        ...router.db.get("employees").find({id}).value(),
        department: department,
        designation: designation,
    }

    router.db.get("employees").find({id}).assign(updatedUser).write();

    return res.status(200).json({message: "Employee Updated Successfully"});
}

export const deleteEmployee = (router) => async(req,res) => {
    const id = Number(req.params.id);
    console.log(id);
    
    const employee = router.db.get("employees").find({id}).value();

    if(!employee) {
        return res.status(400).json({message: "Employees Not Found"});
    }

    router.db.get("employees").remove(employee).write();

    return res.status(200).json({message: "Employee Deleted Successfully"});
}

// Project creation
export const createProject = (router) => async(req,res) => {
    const { name, description, status } = req.body;

    if(!name || !description || !status ) {
        return res.status(400).json({message: "All fields are required"});
    }
    
    const existProject = router.db.get("projects").find({name}).value();
    
    if(existProject){
        return res.status(400).json({message: "projects Already Exist"});
    }

    const newProject = {
        id: Date.now(),
        name: name,
        description: description,
        status: status,
    }

    router.db.get("projects").push(newProject).write();

    res.status(201).json({message: "Project Created Successfully", newProject });
}

export const editProject = (router) => async(req,res) => {
    const id =  Number(req.params.id);
    const {status} = req.body;
    
    const project = router.db.get("projects").find({id}).value();

    if(!project) {
        return res.status(400).json({message: "project Not Found"});
    }

    const updatedProject  = {
        ...router.db.get("projects").find({id}).value(),
        status: status,
    }

    router.db.get("projects").find({id}).assign(updatedProject).write();

    return res.status(200).json({message: "Project Updated Successfully"});
}

export const deleteProject = (router) => async(req,res) => {
    const id = Number(req.params.id);
    console.log(id);
    
    const project = router.db.get("projects").find({id}).value();

    if(!project) {
        return res.status(400).json({message: "projects Not Found"});
    }

    router.db.get("projects").remove(project).write();

    return res.status(200).json({message: "projects Deleted Successfully"});
}

// Add Permissions
export const updateRolePermissions = (router) => async (req, res) => {
  const roleParam = req.params.role;
  const { permissions } = req.body;

  if (!req.user || req.user.role !== "Admin") {
    return res.status(403).json({
      message: "Only Admin can modify role permissions"
    });
  }

  if (roleParam === "Admin") {
    return res.status(403).json({
      message: "Admin role permissions cannot be modified"
    });
  }

  const roleData = router.db
    .get("roles_permissions")
    .find({ role: roleParam })
    .value();

  if (!roleData) {
    return res.status(400).json({
      message: "Role not found"
    });
  }

  const allowedActions = ["view", "add", "edit", "delete"];
  const updatedPermissions = {};

  Object.keys(permissions || {}).forEach(module => {
    if (Array.isArray(permissions[module])) {
      updatedPermissions[module] =
        permissions[module].filter(action =>
          allowedActions.includes(action)
        );
    }
  });

  router.db
    .get("roles_permissions")
    .find({ role: roleParam })
    .assign({ permissions: updatedPermissions })
    .write();

  return res.status(200).json({
    message: "Role permissions updated successfully",
    role: roleParam,
    permissions: updatedPermissions
  });
};
