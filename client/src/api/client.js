const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const rawRequest = (path, options = {}) =>
    fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        ...options,
        body: options.body ? JSON.stringify(options.body) : undefined
    });

// paths where a 401 is a real answer, not a stale-token symptom
const NO_RETRY_PATHS = ["/auth/login", "/auth/refresh", "/auth/signup"];

const request = async (path, options = {}) => {
    let response = await rawRequest(path, options);

    if (response.status === 401 && !NO_RETRY_PATHS.includes(path)) {
        const refreshResponse = await rawRequest("/auth/refresh", { method: "POST" });

        if (refreshResponse.ok) {
            response = await rawRequest(path, options);   // retry the original call once
        }
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};

export default request;
