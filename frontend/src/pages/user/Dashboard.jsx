import React from "react";
import UserLayout from "../../layouts/UserLayout";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <UserLayout>
      <div className="bg-white p-6 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-4">
          User Dashboard
        </h1>

        <h2 className="text-xl">
          Welcome,
          <span className="text-blue-600 font-semibold ml-2">
            {user?.name}
          </span>
        </h2>

        <p className="mt-4 text-gray-600">
          Search stores, submit ratings and manage your account.
        </p>
      </div>
    </UserLayout>
  );
};

export default Dashboard;