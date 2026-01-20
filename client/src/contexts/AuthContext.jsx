import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Mock user for development
const mockUser = {
  id: '1',
  username: 'admin',
  email: 'admin@sapiens.com',
  role: 'admin',
  avatar: null,
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('customerPortalUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    // Mock login - replace with actual API call
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const userData = {
        ...mockUser,
        username,
      };
      
      setUser(userData);
      localStorage.setItem('customerPortalUser', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('customerPortalUser');
  };

  const isRole = (role) => {
    return user?.role === role;
  };

  const hasPermission = (permission) => {
    // Admin has all permissions
    if (user?.role === 'admin') return true;
    // Add permission logic here
    return true;
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      logout,
      isRole,
      hasPermission,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
