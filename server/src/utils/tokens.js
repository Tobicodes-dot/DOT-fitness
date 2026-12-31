import crypto from "node:crypto";
import jwt from "jsonwebtoken";

export function generateAccessToken(userId) {
    return jwt.sign(
        { sub: userId },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
    );
}

export function generateRefreshToken() {
    return crypto.randomBytes(64).toString("hex");
}

export function hashRefreshToken(token) {
    return crypto.createHash("sha256").update(token).digest("hex");
}

export function getRefreshTokenExpiry() {
    const days = Number(process.env.REFRESH_TOKEN_EXPIRES_DAYS || 7);

    return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
}