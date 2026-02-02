import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
   baseURL: 'http://localhost:3000/api/v1',
   timeout: 10000,
   headers: {
      'Content-Type': 'application/json',
   },
});

// Request interceptor - Add auth token to requests
api.interceptors.request.use(
   (config) => {
      const token = localStorage.getItem('accessToken');
      if (token) {
         config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
   },
   (error) => {
      return Promise.reject(error);
   }
);

// Response interceptor - Handle token refresh
api.interceptors.response.use(
   (response) => {
      return response;
   },
   async (error) => {
      const originalRequest = error.config;

      // If error is 401 and we haven't tried to refresh yet
      if (error.response?.status === 401 && !originalRequest._retry) {
         originalRequest._retry = true;

         try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (!refreshToken) {
               throw new Error('No refresh token');
            }

            // Try to refresh the token
            const response = await axios.post(
               'http://localhost:3000/api/v1/auth/refresh',
               { refreshToken }
            );

            const { accessToken } = response.data;
            localStorage.setItem('accessToken', accessToken);

            // Retry the original request with new token
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return api(originalRequest);
         } catch (refreshError) {
            // Refresh failed, clear tokens and redirect to login
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            window.location.href = '/login';
            return Promise.reject(refreshError);
         }
      }

      return Promise.reject(error);
   }
);

export default api;
