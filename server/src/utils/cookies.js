export const refreshCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth",
    maxAge: Number(process.env.REFRESH_TOKEN_EXPIRES_DAYS || 7)
        * 24 * 60 * 60 * 1000,
};