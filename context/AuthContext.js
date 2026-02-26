import { createContext, useState } from "react";

// Creation du context (le conteneur quoi)

export const AuthContext = createContext();

// Creation du provider

export default function AuthContextProvider({ children }) {
  const [userId, setUserId] = useState("");
  const [userToken, setUserToken] = useState("");
  const login = (token, id) => {
    setUserId(id);
    setUserToken(token);
  };

  const logout = () => {
    setUserId("");
    setUserToken("");
  };
  return (
    <AuthContext.Provider value={{ userId, userToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
