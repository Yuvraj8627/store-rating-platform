import React, {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import API from "../../api/axios";
import UserLayout from "../../layouts/UserLayout";

const Stores = () => {
  const [stores, setStores] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [ratingData, setRatingData] =
    useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores =
    async () => {
      try {
        const response =
          await API.get(
            `/stores?search=${search}`
          );

        setStores(response.data);
      } catch (error) {
        console.log(error);
      }
    };

  const submitRating =
    async (storeId) => {
      try {
        const rating =
          ratingData[storeId];

        if (!rating) {
          return toast.error(
            "Please select rating"
          );
        }

        await API.post(
          "/ratings/submit",
          {
            store_id: storeId,
            rating,
          }
        );

        toast.success(
          "Rating submitted successfully"
        );

        fetchStores();
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Failed"
        );
      }
    };

  return (
    <UserLayout>
      <div className="bg-white p-6 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-6">
          Stores
        </h1>

        <input
          type="text"
          placeholder="Search store by name or address"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={
            fetchStores
          }
          className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
        >
          Search
        </button>

        <div className="space-y-4">
          {stores.map(
            (store) => (
              <div
                key={store.id}
                className="border p-5 rounded"
              >
                <h2 className="text-xl font-semibold">
                  {store.name}
                </h2>

                <p className="text-gray-600">
                  {
                    store.address
                  }
                </p>

                <p className="mt-2">
                  Overall Rating:
                  <span className="font-bold ml-2">
                    {store.overall_rating ||
                      0}
                  </span>
                </p>

                <p>
                  Your Rating:
                  <span className="font-bold ml-2">
                    {store.user_rating ||
                      "Not Rated"}
                  </span>
                </p>

                <div className="flex gap-3 mt-4">
                  <select
                    className="border p-2 rounded"
                    value={
                      ratingData[
                        store.id
                      ] || ""
                    }
                    onChange={(
                      e
                    ) =>
                      setRatingData(
                        {
                          ...ratingData,
                          [store.id]:
                            Number(
                              e
                                .target
                                .value
                            ),
                        }
                      )
                    }
                  >
                    <option value="">
                      Select Rating
                    </option>

                    <option value="1">
                      1
                    </option>

                    <option value="2">
                      2
                    </option>

                    <option value="3">
                      3
                    </option>

                    <option value="4">
                      4
                    </option>

                    <option value="5">
                      5
                    </option>
                  </select>

                  <button
                    onClick={() =>
                      submitRating(
                        store.id
                      )
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Submit
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </UserLayout>
  );
};

export default Stores;