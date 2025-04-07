import React, { createContext, useState, useContext } from "react";
import { UserContextType, IUserType } from "@/types/UserType";

// Define the context
const UserContext = createContext<UserContextType>({
    user: null,
    token: null,
    login: () => {},
    logout: () => {},
})

export const randomAlphaNumeric = (length: number) => {
  let s = '';
  Array.from({ length }).some(() => {
    s += Math.random().toString(36).slice(2);
    return s.length >= length;
  });
  return s.slice(0, length);
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Retrieve the stored user from localStorage
  const storedUser = localStorage.getItem("user")

    ? JSON.parse(localStorage.getItem("user") || "{}")
    : null;

  // State for the user
  const [user, setUser] = useState<IUserType | null>(storedUser);
  const [ token, setToken ] = useState( storedUser?.token || '')
  // Login function
  const login = (data: IUserType | null) => {
    if (data) {
      setToken(randomAlphaNumeric(20)); // Generate a random token
      setUser(data); // Update the user state
      localStorage.setItem("user", JSON.stringify(data)); // Save user to localStorage
    } else {
      // If null is passed, perform logout
      setUser(null);
      setToken('');
      localStorage.removeItem("user");
    }
  };

  // Logout function
  const logout = () => {
    setUser(null); // Clear the user state
    localStorage.removeItem("user"); // Remove user from localStorage
  };

  return (
    <UserContext.Provider value={{ user, token, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use the UserContext
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};