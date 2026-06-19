import React, {
  useEffect,
  useState,
} from "react";

import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

const Users = () => {
  const [users, setUsers] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers =
    async () => {
      try {
        const res =
          await API.get(
            "/admin/users"
          );

        setUsers(res.data);
      } catch (error) {
        console.log(error);
      }
    };

  const filteredUsers =
    users.filter(
      (user) =>
        user.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.email
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-5">
        Users
      </h1>

      <input
        type="text"
        placeholder="Search User..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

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
                Role
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(
              (user) => (
                <tr
                  key={
                    user.id
                  }
                  className="border-b"
                >
                  <td className="p-3">
                    {user.name}
                  </td>

                  <td className="p-3">
                    {user.email}
                  </td>

                  <td className="p-3">
                    {
                      user.address
                    }
                  </td>

                  <td className="p-3">
                    {user.role}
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

export default Users;