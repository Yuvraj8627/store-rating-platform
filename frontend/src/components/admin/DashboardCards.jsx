import React from "react";

const DashboardCards = ({
  totalUsers,
  totalStores,
  totalRatings,
}) => {
  const cards = [
    {
      title: "Total Users",
      value: totalUsers,
      color: "text-blue-600",
    },
    {
      title: "Total Stores",
      value: totalStores,
      color: "text-green-600",
    },
    {
      title: "Total Ratings",
      value: totalRatings,
      color: "text-red-600",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-5">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-lg shadow"
        >
          <h3 className="text-lg font-semibold">
            {card.title}
          </h3>

          <p
            className={`text-4xl font-bold mt-3 ${card.color}`}
          >
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;