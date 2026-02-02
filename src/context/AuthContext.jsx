import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
   const context = useContext(AuthContext);
   if (!context) {
      throw new Error('useAuth must be used within an AuthProvider');
   }
   return context;
};

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      // Check if user is logged in on mount
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
         setUser(currentUser);
      }
      setLoading(false);
   }, []);

   const login = async (credentials) => {
      const data = await authService.login(credentials);
      setUser(data.user);
      return data;
   };

   const register = async (userData) => {
      const data = await authService.register(userData);
      return data;
   };

   const logout = () => {
      authService.logout();
      setUser(null);
   };

   const value = {
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user,
      loading,
   };

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
