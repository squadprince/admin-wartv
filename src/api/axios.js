import axios from axios

// creating instance 

const api = axios.creat({
    baseUrl: import.meta.env.VITE_BACKEND_URI/api,
    withCredentials: true, // ✅ REQUIRED for cookies
    headers: {
        "Content-Type": "application/json"
    }
});

// ======================================================
// 🔐 REQUEST INTERCEPTOR (optional token fallback)
// ======================================================

api.interceptors.request.use(
    (config) => {
        // Optional: if you also store token in localStorage (fallback)
        // const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ======================================================
// 🚨 RESPONSE INTERCEPTOR (global error handling)
// ======================================================

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;

        if (status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            console.log("🔒 Unauthorized - session expired");

            // Optional: auto redirect to login
            // window.location.href = "/login";
        }

        if (status === 403) {
            console.log("🚫 Forbidden - not allowed");
        }

        if (status === 500) {
            console.log("🔥 Server error");
        }

        return Promise.reject(error);
    }
);

export default api