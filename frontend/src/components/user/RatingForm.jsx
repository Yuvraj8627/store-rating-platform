import React, { useState } from "react";

const RatingForm = ({
  initialRating = "",
  onSubmit,
  loading = false,
}) => {
  const [rating, setRating] =
    useState(initialRating);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rating) return;

    onSubmit(Number(rating));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 items-center"
    >
      <select
        value={rating}
        onChange={(e) =>
          setRating(e.target.value)
        }
        className="border rounded p-2"
      >
        <option value="">
          Select Rating
        </option>

        {[1, 2, 3, 4, 5].map(
          (num) => (
            <option
              key={num}
              value={num}
            >
              {num}
            </option>
          )
        )}
      </select>

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        {loading
          ? "Saving..."
          : "Save Rating"}
      </button>
    </form>
  );
};

export default RatingForm;