import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4">
      <h1 className="text-7xl font-bold text-yellow-500">
        403
      </h1>

      <h2 className="text-3xl font-semibold mt-4">
        Unauthorized Access
      </h2>

      <p className="text-gray-600 mt-2 text-center">
        You do not have permission to access this page.
      </p>

      <Link
        to="/login"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Back To Login
      </Link>
    </div>
  );
};

export default Unauthorized;