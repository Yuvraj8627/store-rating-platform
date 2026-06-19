import React, {
  useState,
  useMemo,
} from "react";

const StoreTable = ({
  stores,
}) => {
  const [search, setSearch] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("asc");

  const filteredStores =
    useMemo(() => {
      let result =
        stores.filter(
          (store) =>
            store.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            store.email
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            store.address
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
      stores,
      search,
      sortOrder,
    ]);

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search store..."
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
              Rating
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredStores.map(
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

                <td className="p-3 font-semibold">
                  {store.rating ||
                    0}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StoreTable;