import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api/v1"
});

// Automatically intercept every request going out and attach the token if it exists
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Matches what our JWTRequestFilter expects
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;