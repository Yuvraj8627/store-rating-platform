import React, {
  useState,
  useMemo,
} from "react";

const UserTable = ({
  users,
}) => {
  const [search, setSearch] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("asc");

  const filteredUsers =
    useMemo(() => {
      let result =
        users.filter(
          (user) =>
            user.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            user.email
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            user.role
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )
        );

      result.sort((a, b) => {
        if (sortOrder === "asc") {
          return a.name.localeCompare(
            b.name
          );
        }

        return b.name.localeCompare(
          a.name
        );
      });

      return result;
    }, [
      users,
      search,
      sortOrder,
    ]);

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="border p-2 rounded w-72"
        />

        <button
          onClick={() =>
            setSortOrder(
              sortOrder ===
                "asc"
                ? "desc"
                : "asc"
            )
          }
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Sort Name (
          {sortOrder})
        </button>
      </div>

      <table className="w-full">
        <thead>
          <tr className="bg-slate-100">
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
  );
};

export default UserTable;