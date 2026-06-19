import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({
  role,
}) => {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
      <h2 className="text-lg font-bold mb-6">
        Navigation
      </h2>

      <nav className="space-y-3">
        {role ===
          "ADMIN" && (
          <>
            <Link
              to="/admin/dashboard"
              className="block hover:text-blue-400"
            >
              Dashboard
            </Link>

            <Link
              to="/admin/users"
              className="block hover:text-blue-400"
            >
              Users
            </Link>

            <Link
              to="/admin/stores"
              className="block hover:text-blue-400"
            >
              Stores
            </Link>

            <Link
              to="/admin/add-user"
              className="block hover:text-blue-400"
            >
              Add User
            </Link>

            <Link
              to="/admin/add-store"
              className="block hover:text-blue-400"
            >
              Add Store
            </Link>
          </>
        )}

        {role ===
          "USER" && (
          <>
            <Link
              to="/user/dashboard"
              className="block hover:text-blue-400"
            >
              Dashboard
            </Link>

            <Link
              to="/user/stores"
              className="block hover:text-blue-400"
            >
              Stores
            </Link>

            <Link
              to="/user/change-password"
              className="block hover:text-blue-400"
            >
              Change Password
            </Link>
          </>
        )}

        {role ===
          "STORE_OWNER" && (
          <>
            <Link
              to="/owner/dashboard"
              className="block hover:text-blue-400"
            >
              Dashboard
            </Link>

            <Link
              to="/owner/change-password"
              className="block hover:text-blue-400"
            >
              Change Password
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;