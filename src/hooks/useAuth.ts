import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '../store';
import { loginStart, loginSuccess, loginFailure, logout } from '../store/slices/authSlice';
import { authAPI, setAuthToken } from '../services/api';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);

  const login = useCallback(async (email: string, password: string) => {
    try {
      dispatch(loginStart());
      const data = await authAPI.login(email, password);
      const token = data.token;

      // Set the token for subsequent requests
      localStorage.setItem('token', token);
      setAuthToken(token);

      const userProfile = await authAPI.getProfile(); 
      
      dispatch(loginSuccess({ user: userProfile.user, token }));
      toast.success('Login successful!');
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed';
      dispatch(loginFailure(message));
      toast.error(message);
      return { success: false, error: message };
    }
  }, [dispatch]);

  const register = useCallback(async (name: string, email: string, password: string) => {
    try {
      dispatch(loginStart());
      const data = await authAPI.register(name, email, password);
      const token = data.token;

      // Set the token for subsequent requests
      localStorage.setItem('token', token);
      setAuthToken(token);

      const userProfile = await authAPI.getProfile();

      dispatch(loginSuccess({ user: userProfile.user, token }));
      toast.success('Account created successfully!');
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.message || 'Registration failed';
      dispatch(loginFailure(message));
      toast.error(message);
      return { success: false, error: message };
    }
  }, [dispatch]);

  const logoutUser = useCallback(() => {
    localStorage.removeItem('token'); 
    setAuthToken(null);
    dispatch(logout());
    toast.success('Logged out successfully');
  }, [dispatch]);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (token) {
      setAuthToken(token);
      try {
        const userProfile = await authAPI.getProfile(); 
        dispatch(loginSuccess({ user: userProfile.user, token }));
      } catch (error) {
        localStorage.removeItem('token');
        setAuthToken(null);
        dispatch(logout());
      }
    }
  }, [dispatch]);

  return {
    ...auth,
    login,
    register,
    logout: logoutUser,
    checkAuth,
  };
};