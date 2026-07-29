'use client';

import { useState } from 'react';

// Mock user data for demonstration
const MOCK_USERS = [
  { id: 1, email: 'user@example.com', password: 'password123', name: 'John Doe' }
];

export function useAuth() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sign up function
  const signUp = async (userData) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user already exists
      const existingUser = MOCK_USERS.find(user => user.email === userData.email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }
      
      // Create new user
      const newUser = {
        id: Date.now(),
        email: userData.email,
        password: userData.password,
        name: userData.name || userData.email.split('@')[0]
      };
      
      // In a real app, you would send this to your backend
      // MOCK_USERS.push(newUser);
      
      setCurrentUser(newUser);
      return { success: true, user: newUser };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Sign in function
  const signIn = async (credentials) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find user
      const user = MOCK_USERS.find(
        u => u.email === credentials.email && u.password === credentials.password
      );
      
      if (!user) {
        throw new Error('Invalid email or password');
      }
      
      setCurrentUser(user);
      return { success: true, user };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Sign out function
  const signOut = () => {
    setCurrentUser(null);
    return { success: true };
  };

  return {
    currentUser,
    loading,
    error,
    signUp,
    signIn,
    signOut
  };
}

// Helper functions for direct use
export async function signUpUser(userData) {
  // In a real app, this would be an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const existingUser = MOCK_USERS.find(user => user.email === userData.email);
      if (existingUser) {
        resolve({ success: false, error: 'User with this email already exists' });
      } else {
        const newUser = {
          id: Date.now(),
          email: userData.email,
          password: userData.password,
          name: userData.name || userData.email.split('@')[0]
        };
        // MOCK_USERS.push(newUser);
        resolve({ success: true, user: newUser });
      }
    }, 1000);
  });
}

export async function signInUser(credentials) {
  // In a real app, this would be an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(
        u => u.email === credentials.email && u.password === credentials.password
      );
      
      if (!user) {
        resolve({ success: false, error: 'Invalid email or password' });
      } else {
        resolve({ success: true, user });
      }
    }, 1000);
  });
}