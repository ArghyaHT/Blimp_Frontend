import axios from "axios";

const BASE_URL = "https://blimp-final-3k1j.onrender.com/api/v1/auth";

const api = axios.create({
    baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.token = token;
    }
    return config;
});

export default api;
