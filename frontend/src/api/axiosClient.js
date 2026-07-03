// ------------------------------------------------------------------
// Single pre-configured axios instance for the whole app.
// Every API module imports THIS instead of calling axios directly, so
// the base URL, headers, timeout, and error shape are defined once.
// ------------------------------------------------------------------
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor: unwrap our { success, message, data } envelope
// and normalize errors so components get a clean Error(message).
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
