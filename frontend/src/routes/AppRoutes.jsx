import React from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "../components/common/ProtectedRoute";


import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";


import AdminDashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Stores from "../pages/admin/Stores";
import AddUser from "../pages/admin/AddUser";
import AddStore from "../pages/admin/AddStore";


import UserDashboard from "../pages/user/Dashboard";
import UserStores from "../pages/user/Stores";
import UserChangePassword from "../pages/user/ChangePassword";


import OwnerDashboard from "../pages/owner/Dashboard";
import OwnerChangePassword from "../pages/owner/ChangePassword";


import NotFound from "../pages/common/NotFound";
import Unauthorized from "../pages/common/Unauthorized";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Default */}
      <Route
        path="/"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />

      {/* Auth */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={[
              "ADMIN",
            ]}
          >
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute
            allowedRoles={[
              "ADMIN",
            ]}
          >
            <Users />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/stores"
        element={
          <ProtectedRoute
            allowedRoles={[
              "ADMIN",
            ]}
          >
            <Stores />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-user"
        element={
          <ProtectedRoute
            allowedRoles={[
              "ADMIN",
            ]}
          >
            <AddUser />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-store"
        element={
          <ProtectedRoute
            allowedRoles={[
              "ADMIN",
            ]}
          >
            <AddStore />
          </ProtectedRoute>
        }
      />

      {/* User Routes */}

      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={[
              "USER",
            ]}
          >
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/stores"
        element={
          <ProtectedRoute
            allowedRoles={[
              "USER",
            ]}
          >
            <UserStores />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/change-password"
        element={
          <ProtectedRoute
            allowedRoles={[
              "USER",
            ]}
          >
            <UserChangePassword />
          </ProtectedRoute>
        }
      />

      {/* Owner Routes */}

      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={[
              "STORE_OWNER",
            ]}
          >
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/change-password"
        element={
          <ProtectedRoute
            allowedRoles={[
              "STORE_OWNER",
            ]}
          >
            <OwnerChangePassword />
          </ProtectedRoute>
        }
      />

      {/* Common */}

      <Route
        path="/unauthorized"
        element={
          <Unauthorized />
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
};

export default AppRoutes;