import { Login } from "../controllers/login.js";

export const authRoutes = (server, router) => {
    server.post("/login",Login(router));
}