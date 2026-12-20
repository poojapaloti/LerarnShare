
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      const token = localStorage.getItem("learnshare_token");
      if (!token) {
        localStorage.removeItem("learnshare_user");
        if (active) setLoading(false);
        return;
      }

      try {
        // Never trust a cached user alone. Verify the saved JWT with the API.
        const response = await api.get("/auth/me");
        const currentUser = response.data?.user;
        if (!currentUser?.id || !currentUser?.role) {
          throw new Error("Invalid session response");
        }
        localStorage.setItem("learnshare_user", JSON.stringify(currentUser));
        if (active) setUser(currentUser);
      } catch (_error) {
        localStorage.removeItem("learnshare_token");
        localStorage.removeItem("learnshare_user");
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    const handleUnauthorized = () => {
      localStorage.removeItem("learnshare_token");
      localStorage.removeItem("learnshare_user");
      if (active) setUser(null);
    };

    window.addEventListener("learnshare:unauthorized", handleUnauthorized);
    restoreSession();
    return () => {
      active = false;
      window.removeEventListener("learnshare:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = async (email, password) => {
    localStorage.removeItem("learnshare_token");
    localStorage.removeItem("learnshare_user");
    setUser(null);
    const response = await api.post("/auth/login", {
      email,
      password
    });

    const data = response.data;

    const token = data.token || data.accessToken;
    const loggedInUser = data.user;

    if (!token || !loggedInUser) {
      throw new Error("Invalid login response from server");
    }

    localStorage.setItem("learnshare_token", token);
    localStorage.setItem(
      "learnshare_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return loggedInUser;
  };

  const register = async (formData) => {
    const response = await api.post("/auth/register", formData);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("learnshare_token");
    localStorage.removeItem("learnshare_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
