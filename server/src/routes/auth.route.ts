import { Router } from "express";
import { login, logout, register } from "../controllers/auth.controller.ts";

const authRouter = Router();

authRouter.post('/login', login);
authRouter.post('/register', register);
authRouter.post('/logut', logout);

export default authRouter;