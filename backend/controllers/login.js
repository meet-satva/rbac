import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config();

export const Login = (router) => async (req, res) => {
    const { email, password } = req.body;
    const db = router.db;

    const users = db.get("users").value();

    const user = users.find(u => u.email === email);
    if (!user) {
        return res.status(401).json({ message: "Invalid Credential" });
    }
   
      let permissions = {};

    if (user.email === "admin@rbac.com") {
        if (password !== user.password) {
            return res.status(401).json({ message: "Invalid Credential" });
        }
        const adminPerm = db.get("roles_permissions").find({ role: "Admin" }).value();
        permissions = adminPerm ? adminPerm.permissions : {};
    } 
    else {
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: "Invalid Credential" });
        }
         const rolePerm = db.get("roles_permissions").find({ role: user.role }).value();
        permissions = rolePerm ? rolePerm.permissions : {};
    }


    const token = jwt.sign(
        {
            id: user.id,
            role: user.role,
            permissions: permissions,

        },
        process.env.SECRET,
        { expiresIn: "1h" }
    );

    return res.json({
        message: "Login Successful",
        token: token,
        email: user.email,
        role: user.role,
        permissions: permissions,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        }
    });
};