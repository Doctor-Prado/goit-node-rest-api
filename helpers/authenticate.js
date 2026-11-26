import jwt from "jsonwebtoken";
import { findUserById } from "../services/usersServices.js";
import mongoose from "mongoose";
const authenticate = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization) {
            return res.status(401).json({
                message: "Not authorized"
            })
        }
        const [scheme, token, ...rest] = authorization.split(" ");
        if (scheme.toLowerCase() !== "bearer" || !token || rest.length > 0) {
            return res.status(401).json({
                message: "Not authorized"
            })
        }
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (!mongoose.isObjectIdOrHexString(payload?.id)) {
            return res.status(401).json({
                message: "Not authorized"
            })
        }
        const user = await findUserById({
            userId: payload.id,
        });
        if (!user || user.token !== token) {
            return res.status(401).json({
                message: "Not authorized"
            })
        }

        req.user = user;
        next()

    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                message: "Not authorized"
            })
        }
        next(error)
    }
}

export default authenticate