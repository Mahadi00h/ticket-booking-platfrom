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
  const register = async (email, password, name, photoURL, isVendor, vendorCode) => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update profile with name and photo
      await updateProfile(result.user, {
        displayName: name,
        photoURL: photoURL || 'https://i.ibb.co/MBtjqXQ/no-avatar.png',
      });

      // Save user to database
      await saveUserToDatabase({
        name,
        email,
        photoURL: photoURL || 'https://i.ibb.co/MBtjqXQ/no-avatar.png',
        firebaseUID: result.user.uid,
        role: isVendor ? 'vendor' : 'user',
        vendorCode: isVendor ? vendorCode : null,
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
      
      // Save user to database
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
      // Clear JWT from backend
      await axiosPublic.post('/auth/logout', {}, { withCredentials: true });
      
      // Sign out from Firebase
      await signOut(auth);
      
      setUser(null);
      setDbUser(null);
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

  // Get JWT token
  const getJWTToken = async (email) => {
    try {
      const response = await axiosPublic.post(
        '/auth/jwt',
        { email },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      console.error('Error getting JWT token:', error);
      throw error;
    }
  };

  // Fetch user data from database
  const fetchUserFromDB = useCallback(async (email) => {
    try {
      const response = await axiosPublic.get(`/users/profile/${email}`, {
        withCredentials: true,
      });
      setDbUser(response.data.data);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching user from DB:', error);
      return null;
    }
  }, []);

  // Auth state observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        try {
          // Get JWT token
          await getJWTToken(currentUser.email);
          
          // Fetch user data from database
          await fetchUserFromDB(currentUser.email);
        } catch (error) {
          console.error('Auth state change error:', error);
        }
      } else {
        setUser(null);
        setDbUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [fetchUserFromDB]);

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
    isUser: dbUser?.role === 'user',
    isFraud: dbUser?.isFraud || false,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
