import { useState, useEffect, useCallback } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '../config/firebase.config';
import { axiosPublic } from '../config/axios.config';
import AuthContext from '../context/AuthContext';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [dbUser, setDbUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Register with email and password
  const register = async (email, password, name, photoURL) => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(result.user, {
        displayName: name,
        photoURL: photoURL || 'https://i.ibb.co/MBtjqXQ/no-avatar.png',
      });

      await saveUserToDatabase({
        name,
        email,
        photoURL: photoURL || 'https://i.ibb.co/MBtjqXQ/no-avatar.png',
        firebaseUID: result.user.uid,
      });

      return result;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login with email and password
  const login = async (email, password) => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login with Google
  const googleLogin = async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      
      await saveUserToDatabase({
        name: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
        firebaseUID: result.user.uid,
      });

      return result;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    setLoading(true);
    try {
      await axiosPublic.post('/auth/logout', {}, { withCredentials: true });
      await signOut(auth);
      setUser(null);
      setDbUser(null);
      localStorage.removeItem('user'); // Clear stored user
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Password reset
  const resetPassword = async (email) => {
    setAuthError(null);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      setAuthError(error.message);
      throw error;
    }
  };

  // Save user to database
  const saveUserToDatabase = async (userData) => {
    try {
      const response = await axiosPublic.post('/auth/users', userData);
      return response.data;
    } catch (error) {
      console.error('Error saving user to database:', error);
      throw error;
    }
  };

  // Get JWT token with retry logic
  const getJWTToken = async (email, retries = 3) => {
    try {
      const response = await axiosPublic.post(
        '/auth/jwt',
        { email },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404 && retries > 0) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return getJWTToken(email, retries - 1);
      }
      console.error('Error getting JWT token:', error);
      throw error;
    }
  };

  // ✅ FIXED: Fetch user data from database
  const fetchUserFromDB = useCallback(async (email) => {
    try {
      console.log('🔍 Fetching user from DB for:', email);
      
      const response = await axiosPublic.get(`/users/profile/${email}`, {
        withCredentials: true,
      });
      
      console.log('📦 Full API Response:', response.data);
      
      // ✅ FIX: Handle both "user" and "data" response formats
      const userData = response.data.user || response.data.data || response.data;
      
      console.log('👤 User Data:', userData);
      console.log('🔑 User Role:', userData?.role);
      
      if (userData) {
        setDbUser(userData);
        // Also save to localStorage for persistence
        localStorage.setItem('dbUser', JSON.stringify(userData));
      }
      
      return userData;
    } catch (error) {
      console.error('❌ Error fetching user from DB:', error);
      console.error('❌ Error details:', error.response?.data);
      
      // Try to get from localStorage as fallback
      const storedUser = localStorage.getItem('dbUser');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setDbUser(parsed);
        return parsed;
      }
      
      return null;
    }
  }, []);

  // Auth state observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log('🔥 Auth State Changed:', currentUser?.email);
      
      if (currentUser) {
        setUser(currentUser);
        
        try {
          // Get JWT token
          console.log('🎫 Getting JWT token...');
          await getJWTToken(currentUser.email);
          console.log('✅ JWT token received');
          
          // Fetch user data from database
          console.log('📥 Fetching user from database...');
          const userData = await fetchUserFromDB(currentUser.email);
          console.log('✅ User data fetched:', userData);
          console.log('👤 Role:', userData?.role);
          
        } catch (error) {
          console.error('❌ Auth state change error:', error);
        }
      } else {
        setUser(null);
        setDbUser(null);
        localStorage.removeItem('dbUser');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [fetchUserFromDB]);

  // Load dbUser from localStorage on initial mount
  useEffect(() => {
    const storedDbUser = localStorage.getItem('dbUser');
    if (storedDbUser && !dbUser) {
      try {
        setDbUser(JSON.parse(storedDbUser));
      } catch (e) {
        console.error('Error parsing stored dbUser:', e);
      }
    }
  }, []);

  // Clear auth error
  const clearError = useCallback(() => {
    setAuthError(null);
  }, []);

  // Refresh user data
  const refreshUser = useCallback(async () => {
    if (user?.email) {
      await fetchUserFromDB(user.email);
    }
  }, [user, fetchUserFromDB]);

  const value = {
    user,
    dbUser,
    loading,
    authError,
    register,
    login,
    googleLogin,
    logout,
    resetPassword,
    clearError,
    refreshUser,
    isAuthenticated: !!user,
    role: dbUser?.role || 'user',
    isAdmin: dbUser?.role === 'admin',
    isVendor: dbUser?.role === 'vendor',
    isUser: dbUser?.role === 'user' || !dbUser?.role,
    isFraud: dbUser?.isFraud || false,
  };

  // Debug log
  console.log('🔐 Auth Context Value:', {
    email: user?.email,
    role: dbUser?.role,
    isAdmin: dbUser?.role === 'admin',
    isVendor: dbUser?.role === 'vendor'
  });

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;