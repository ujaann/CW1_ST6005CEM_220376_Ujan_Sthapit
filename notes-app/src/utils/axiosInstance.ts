import axios from "axios";
import { BASE_URL } from "./constants";
import { type NavigateFunction } from "react-router-dom";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.defaults.withCredentials = true;

export const setupAxiosInterceptors = (
  navigate: NavigateFunction,
  token: string | null,
  storeToken: (token: string) => void
) => {
  // Request interceptor
  axiosInstance.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor
  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      // Token expired case
      if ((error.response?.status === 401 && !originalRequest._retry, token)) {
        originalRequest._retry = true;

        try {
          const { data } = await axios.post(
            `${BASE_URL}api/user/refresh-token`,
            {},
            {
              withCredentials: true,
            }
          );
          const newToken = data.accessToken;

          storeToken(newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          // Refresh token failed - force logout
          navigate("/login");
          return Promise.reject(refreshError);
        }
      }

      // Other 401 cases
      if (error.response?.status === 401) {
        navigate("/login");
      }

      return Promise.reject(error);
    }
  );
};
export default axiosInstance;
