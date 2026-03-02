
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const authMiddleware = (req,res,next) => {

    if(req.path === "/login") {
        return next();
    }

    const authHeader = req.headers.authorization;

    if(!authHeader) {
       return res.status(401).json({message: "token missing"});
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token, process.env.SECRET);
        req.user = decoded;
        next();
    } catch(err) {
        return res.status(401).json({message: "Invalid Token"});
    }
}
