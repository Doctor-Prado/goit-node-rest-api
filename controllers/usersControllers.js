import { findUserByEmail, createUser, comparePassword, generateToken, updateToken, updateUserAvatar } from '../services/usersServices.js';
import { Jimp } from 'jimp';
import fs from "node:fs/promises";
import path from "node:path";

export const updateAvatar = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Avatar is required"
            })
        }
        const image = await Jimp.read(req.file.path);
        image.cover({
            w: 250,
            h: 250
        });
        const userId = req.user._id
        const filename = `${userId}.jpg`;

        const avatarPath = path.join("public", "avatars", filename);
        await image.write(avatarPath);
        await fs.unlink(req.file.path);

        const avatarURL = path.posix.join("/avatars", filename);
        const updatedUser = await updateUserAvatar({ userId, avatarURL });
        if (!updatedUser) {
            return res.status(401).json({
                message: "Not authorized"
            })
        }
        res.status(200).json({
            avatarURL: updatedUser.avatarURL,
        })
    } catch (error) {
        if (req.file?.path) {
            await fs.rm(req.file.path, { force: true })
                .catch(console.error);
        }

        next(error);
    }
}

export const register = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const emailCheck = await findUserByEmail(email);
        if (emailCheck) {
            return res.status(409).json({
                message: "Email in use"
            });
        }
        const createdUser = await createUser({ email, password });
        res.status(201).json({
            user: {
                email: createdUser.email,
                subscription: createdUser.subscription,
                avatarURL: createdUser.avatarURL

            }
        })

    } catch (error) {
        next(error)
    }
}

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(401).json({
                message: "Email or password is wrong"
            });
        };
        const isPasswordValid = await comparePassword({
            password: password,
            hashedPassword: user.password
        });

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Email or password is wrong"
            });
        };
        const token = generateToken(user._id);
        const updatedUser = await updateToken({
            userId: user._id,
            token: token
        });
        if (!updatedUser) {
            return res.status(401).json({
                message: "Email or password is wrong"
            });
        };
        res.status(200).json({
            "token": token,
            "user": {
                "email": updatedUser.email,
                "subscription": updatedUser.subscription
            }
        })
    } catch (error) {
        next(error)
    }
}

export const logout = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const updatedUser = await updateToken({
            userId,
            token: null
        });

        if (!updatedUser) {
            return res.status(401).json({
                message: "Not authorized"
            });
        }

        return res.status(204).end();

    } catch (error) {
        next(error);
    }
};

export const current = (req, res) => {
    const { email, subscription } = req.user;

    return res.status(200).json({
        email,
        subscription
    });
};