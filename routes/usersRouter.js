import express from "express";
import {
    register,
    login,
    logout,
    current,
    updateAvatar
} from "../controllers/usersControllers.js";

import {
    registerSchema,
    loginSchema
} from "../schemas/usersSchemas.js";

import validateBody from "../helpers/validateBody.js";
import authenticate from "../helpers/authenticate.js";
import upload from "../helpers/upload.js";

const usersRouter = express.Router();

usersRouter.post("/register", validateBody(registerSchema), register);

usersRouter.post("/login", validateBody(loginSchema), login);

usersRouter.post("/logout", authenticate, logout);

usersRouter.get("/current", authenticate, current);

usersRouter.patch("/avatars", authenticate, upload.single("avatar"), updateAvatar);

export default usersRouter;