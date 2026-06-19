import React, {
  useEffect,
  useState,
} from "react";

import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

const Dashboard = () => {
  const [stats, setStats] =
    useState({
      totalUsers: 0,
      totalStores: 0,
      totalRatings: 0,
    });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard =
    async () => {
      try {
        const res =
          await API.get(
            "/admin/dashboard"
          );

        setStats(res.data);
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">
            Users
          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-2">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">
            Stores
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-2">
            {stats.totalStores}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">
            Ratings
          </h2>

          <p className="text-4xl font-bold text-red-600 mt-2">
            {stats.totalRatings}
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;