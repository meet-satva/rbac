
import { authRoutes } from "./routes/authRoutes.js";
import { adminRoutes } from "./routes/adminRoutes.js";
import { authMiddleware } from "./middlewares/auth.js";
import { permission } from "./middlewares/permission.js";
import jsonServer from "json-server";
import dotenv from "dotenv";

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
dotenv.config();

const PORT = process.env.PORT;

server.use(jsonServer.bodyParser);
server.use(middlewares);
server.use((req, res, next) => {
    req.db = router.db;
    next();
});

authRoutes(server,router);

server.use(authMiddleware);
server.use(permission);

adminRoutes(server,router);

server.use(router);

server.listen(PORT, () => {
    console.log('JSON Server is running');
});



