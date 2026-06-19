import React from "react";
import { useNavigate } from "react-router-dom";

import {
  useAuth,
} from "../../context/AuthContext";

const Navbar = () => {
  const navigate =
    useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  const handleLogout =
    () => {
      logout();
      navigate("/login");
    };

  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">
        Store Rating Platform
      </h1>

      <div className="flex items-center gap-4">
        <span className="font-medium">
          {user?.name}
        </span>

        <button
          onClick={
            handleLogout
          }
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;