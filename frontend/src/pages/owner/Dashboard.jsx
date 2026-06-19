import React, {
  useEffect,
  useState,
} from "react";

import API from "../../api/axios";
import StoreOwnerLayout from "../../layouts/StoreOwnerLayout";

const Dashboard = () => {
  const [averageRating, setAverageRating] =
    useState(0);

  const [ratings, setRatings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard =
    async () => {
      try {
        const response =
          await API.get(
            "/stores/owner/dashboard"
          );

        setAverageRating(
          response.data.averageRating
        );

        setRatings(
          response.data.ratings || []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  if (loading) {
    return (
      <StoreOwnerLayout>
        <p>Loading...</p>
      </StoreOwnerLayout>
    );
  }

  return (
    <StoreOwnerLayout>
      <h1 className="text-3xl font-bold mb-6">
        Store Owner Dashboard
      </h1>

      {/* Average Rating Card */}

      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-2">
          Average Store Rating
        </h2>

        <p className="text-5xl font-bold text-green-600">
          {averageRating || 0}
        </p>
      </div>

      {/* Users Ratings Table */}

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-xl font-semibold">
            Users Who Rated Your Store
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Rating
              </th>
            </tr>
          </thead>

          <tbody>
            {ratings.length >
            0 ? (
              ratings.map(
                (
                  item,
                  index
                ) => (
                  <tr
                    key={
                      index
                    }
                    className="border-b"
                  >
                    <td className="p-3">
                      {
                        item.name
                      }
                    </td>

                    <td className="p-3">
                      {
                        item.email
                      }
                    </td>

                    <td className="p-3 font-semibold">
                      {
                        item.rating
                      }
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="text-center p-5"
                >
                  No ratings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </StoreOwnerLayout>
  );
};

export default Dashboard;