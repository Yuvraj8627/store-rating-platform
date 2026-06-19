import React from "react";
import RatingForm from "./RatingForm";

const RatingModal = ({
  isOpen,
  onClose,
  storeName,
  currentRating,
  onSubmit,
  loading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold">
            Rate Store
          </h2>

          <button
            onClick={onClose}
            className="text-red-600 text-xl"
          >
            ✕
          </button>
        </div>

        <p className="mb-4">
          Store:
          <span className="font-semibold ml-2">
            {storeName}
          </span>
        </p>

        <RatingForm
          initialRating={
            currentRating
          }
          onSubmit={onSubmit}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default RatingModal;