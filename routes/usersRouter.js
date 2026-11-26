import express from "express";
import {
    register,
    login,
    logout,
    current
} from "../controllers/usersControllers.js";

import {
    registerSchema,
    loginSchema
} from "../schemas/usersSchemas.js";

import validateBody from "../helpers/validateBody.js";
import authenticate from "../helpers/authenticate.js";

const usersRouter = express.Router();

usersRouter.post("/register", validateBody(registerSchema), register);

usersRouter.post("/login", validateBody(loginSchema), login);

usersRouter.post("/logout", authenticate, logout);

usersRouter.get("/current", authenticate, current);

export default usersRouter;