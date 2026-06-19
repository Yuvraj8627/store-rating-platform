import React from "react";

const AverageRatingCard = ({
  averageRating = 0,
}) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-3">
        Average Store Rating
      </h2>

      <div className="flex items-center justify-center">
        <span className="text-5xl font-bold text-green-600">
          {averageRating}
        </span>
      </div>

      <p className="text-center text-gray-500 mt-3">
        Based on all submitted ratings
      </p>
    </div>
  );
};

export default AverageRatingCard;