import React, {
  useEffect,
  useState,
} from "react";

import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

const Stores = () => {
  const [stores, setStores] =
    useState([]);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores =
    async () => {
      try {
        const res =
          await API.get(
            "/admin/stores"
          );

        setStores(res.data);
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-5">
        Stores
      </h1>

      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-200">
              <th className="p-3">
                Name
              </th>

              <th className="p-3">
                Email
              </th>

              <th className="p-3">
                Address
              </th>

              <th className="p-3">
                Rating
              </th>
            </tr>
          </thead>

          <tbody>
            {stores.map(
              (store) => (
                <tr
                  key={
                    store.id
                  }
                  className="border-b"
                >
                  <td className="p-3">
                    {store.name}
                  </td>

                  <td className="p-3">
                    {
                      store.email
                    }
                  </td>

                  <td className="p-3">
                    {
                      store.address
                    }
                  </td>

                  <td className="p-3">
                    {store.rating ||
                      0}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default Stores;