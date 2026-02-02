import api from './api';

export const authService = {
   // Register new user
   register: async (userData) => {
      const response = await api.post('/auth/register', userData);
      return response.data;
   },

   // Login user
   login: async (credentials) => {
      const response = await api.post('/auth/login', credentials);
      const { accessToken, refreshToken, user } = response.data;

      // Store tokens and user data
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));

      return response.data;
   },

   // Logout user
   logout: () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
   },

   // Get current user from localStorage
   getCurrentUser: () => {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
   },

   // Check if user is authenticated
   isAuthenticated: () => {
      return !!localStorage.getItem('accessToken');
   },

   // Refresh access token
   refreshToken: async (refreshToken) => {
      const response = await api.post('/auth/refresh', { refreshToken });
      const { accessToken } = response.data;
      localStorage.setItem('accessToken', accessToken);
      return accessToken;
   },
};
