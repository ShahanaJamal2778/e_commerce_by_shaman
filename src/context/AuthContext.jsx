import { createContext, useContext, useState } from "react";

// 1️⃣ Create Context
const AuthContext = createContext();

// 2️⃣ Provider Component
export function AuthProvider({ children }) {
  // This controls which page is shown: "login" or "signup"
  const [view, setView] = useState("login");

  return (
    <AuthContext.Provider value={{ view, setView }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3️⃣ Custom Hook to use Auth Context
export function useAuth() {
  return useContext(AuthContext);
}
