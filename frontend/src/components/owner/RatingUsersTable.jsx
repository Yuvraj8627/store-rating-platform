import React, {
  useMemo,
  useState,
} from "react";

const RatingUsersTable = ({
  ratings = [],
}) => {
  const [search, setSearch] =
    useState("");

  const filteredRatings =
    useMemo(() => {
      return ratings.filter(
        (item) =>
          item.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          item.email
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
    }, [ratings, search]);

  return (
    <div className="bg-white shadow rounded-lg p-5">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">
          Users Who Rated Your Store
        </h2>

        <input
          type="text"
          placeholder="Search User..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="border rounded-lg px-3 py-2"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-100">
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
            {filteredRatings.length >
            0 ? (
              filteredRatings.map(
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
                  className="text-center p-5 text-gray-500"
                >
                  No ratings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RatingUsersTable;