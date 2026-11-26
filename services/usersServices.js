import User from "../models/user.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";

export async function findUserByEmail(email) {
    const user = await User.findOne({ email });
    return user;
}

export async function createUser({ email, password }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const createdUser = await User.create({
        email,
        password: hashedPassword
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