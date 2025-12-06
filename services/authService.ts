import { User, UserStyle } from "../types";
import { MOCK_USER } from "../constants";

// Simulating Firebase Auth and Firestore User Fetch
export const login = async (email: string, password: string): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock successful login returning the mock user
      resolve(MOCK_USER);
    }, 800);
  });
};

export const register = async (email: string, password: string): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...MOCK_USER,
        email,
        uid: `user_${Math.random().toString(36).substr(2, 9)}`,
      });
    }, 1000);
  });
};

export const updateUserSubscription = async (uid: string): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
        const updatedUser = { ...MOCK_USER, isPremium: true, tokens: 100 };
        resolve(updatedUser);
    }, 500);
  });
}