import request from "./client";

export const signupApi = (userData) =>
    request("/auth/signup", { method: "POST", body: userData });

export const loginApi = (credentials) =>
    request("/auth/login", { method: "POST", body: credentials });

export const logoutApi = () =>
    request("/auth/logout", { method: "POST" });

export const meApi = () =>
    request("/auth/me");

export const refreshApi = () =>
    request("/auth/refresh", { method: "POST" });
