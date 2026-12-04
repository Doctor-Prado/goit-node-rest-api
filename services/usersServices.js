import User from "../models/user.js";
import bcrypt from 'bcrypt';
import gravatar from 'gravatar';
import jwt from "jsonwebtoken";
import { nanoid } from "nanoid";

export async function findUserByEmail(email) {
    const user = await User.findOne({ email });
    return user;
}

export async function createUser({ email, password }) {
    const verificationToken = nanoid();
    const avatarURL = gravatar.url(email, {
        s: "250",
        d: "identicon"
    }, true);
    const hashedPassword = await bcrypt.hash(password, 10);
    const createdUser = await User.create({
        email,
        password: hashedPassword,
        avatarURL,
        verificationToken
    });
    return createdUser;
}

export async function comparePassword({ password, hashedPassword }) {
    const isPasswordValid = await bcrypt.compare(password, hashedPassword);
    return isPasswordValid
}

export function generateToken(userId) {
    const payload = {
        id: userId
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "24h"
    });

    return token;
}

export async function updateToken({ userId, token }) {
    const updatedUser = await User.findByIdAndUpdate(userId, { token }, {
        returnDocument: "after",
        runValidators: true
    });
    return updatedUser
}

export async function findUserById({ userId }) {
    const user = await User.findById(userId);
    return user;
}

export async function updateUserAvatar({ userId, avatarURL }) {
    const updateAvatar = await User.findByIdAndUpdate(userId, {
        avatarURL
    }, {
        returnDocument: "after",
        runValidators: true
    });
    return updateAvatar
}

export async function verifyUser({ verificationToken }) {
    const updatedUser = await User.findOneAndUpdate(
        {
            verificationToken,
            verify: false
        },
        {
            verify: true,
            verificationToken: null
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    return updatedUser;
}