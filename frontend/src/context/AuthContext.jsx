import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(null);

  const [token, setToken] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const storedToken =
      localStorage.getItem("token");

    const storedUser =
      localStorage.getItem("user");

    if (
      storedToken &&
      storedUser
    ) {
      setToken(storedToken);

      setUser(
        JSON.parse(storedUser)
      );
    }

    setLoading(false);
  }, []);

  const login = async (
    email,
    password
  ) => {
    try {
      const response =
        await API.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      const {
        token,
        user,
      } = response.data;

      localStorage.setItem(
        "token",
        token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      setToken(token);

      setUser(user);

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error?.response?.data
            ?.message ||
          "Login failed",
      };
    }
  };

  const register = async (
    formData
  ) => {
    try {
      const response =
        await API.post(
          "/auth/register",
          formData
        );

      return {
        success: true,
        message:
          response.data.message,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error?.response?.data
            ?.message ||
          "Registration failed",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    setUser(null);

    setToken(null);
  };

  const changePassword =
    async (
      oldPassword,
      newPassword
    ) => {
      try {
        const response =
          await API.put(
            "/auth/update-password",
            {
              oldPassword,
              newPassword,
            }
          );

        return {
          success: true,
          message:
            response.data.message,
        };
      } catch (error) {
        return {
          success: false,
          message:
            error?.response?.data
              ?.message ||
            "Password update failed",
        };
      }
    };

  const value = {
    user,
    token,
    loading,

    login,
    register,
    logout,
    changePassword,

    isAuthenticated:
      !!token,

    role:
      user?.role || null,
  };

  return (
    <AuthContext.Provider
      value={value}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(
    AuthContext
  );
};

export default AuthContext;