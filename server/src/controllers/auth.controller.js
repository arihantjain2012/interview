const authService = require("../services/auth.service");

const signup = async (req, res) => {
    const user = await authService.signup(req.body);

    res.status(201).json({
        success: true,
        data: user
    });
};

const login = async (req, res) => {
    const response = await authService.login(req.body);

    res.cookie("token", response.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60 * 1000 // 15 minutes — matches JWT_EXPIRES
    });

    res.cookie("refreshToken", response.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/api/auth/refresh",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(200).json({
        success: true,
        data: { user: response.user }
    });
};
const refreshAccessToken = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "No refresh token provided"
            });
        }

        const newAccessToken = authService.refresh(refreshToken);

        res.cookie("token", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            message: "Access token refreshed"
        });
    } catch (err) {
        res.status(401).json({
            success: false,
            message: "Invalid or expired refresh token"
        });
    }
};

const logout = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/api/auth/refresh"
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};


const me = async (req, res) => {
    res.status(200).json({
        success: true,
        data: req.user
    });
};
module.exports = {
    signup,
    login,
    logout,
    refreshAccessToken,
    me
};
