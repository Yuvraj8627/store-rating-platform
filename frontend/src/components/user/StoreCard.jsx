import React, {
  useState,
} from "react";

import toast from "react-hot-toast";

import API from "../../api/axios";
import RatingModal from "./RatingModal";

const StoreCard = ({
  store,
  refreshStores,
}) => {
  const [openModal, setOpenModal] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const handleRatingSubmit =
    async (rating) => {
      try {
        setLoading(true);

        await API.post(
          "/ratings/submit",
          {
            store_id:
              store.id,
            rating,
          }
        );

        toast.success(
          "Rating submitted successfully"
        );

        setOpenModal(false);

        if (
          refreshStores
        ) {
          refreshStores();
        }
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Failed to submit rating"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
      <div className="bg-white shadow rounded-lg p-5 border">
        <h2 className="text-xl font-bold mb-2">
          {store.name}
        </h2>

        <p className="text-gray-600 mb-3">
          {store.address}
        </p>

        <div className="space-y-2">
          <p>
            <strong>
              Overall Rating:
            </strong>{" "}
            {store.overall_rating ||
              0}
          </p>

          <p>
            <strong>
              Your Rating:
            </strong>{" "}
            {store.user_rating ||
              "Not Rated"}
          </p>
        </div>

        <button
          onClick={() =>
            setOpenModal(
              true
            )
          }
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {store.user_rating
            ? "Update Rating"
            : "Submit Rating"}
        </button>
      </div>

      <RatingModal
        isOpen={
          openModal
        }
        onClose={() =>
          setOpenModal(
            false
          )
        }
        storeName={
          store.name
        }
        currentRating={
          store.user_rating
        }
        onSubmit={
          handleRatingSubmit
        }
        loading={loading}
      />
    </>
  );
};

export default StoreCard;