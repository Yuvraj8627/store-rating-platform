import React from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";

const StoreOwnerLayout = ({
  children,
}) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex">
        <Sidebar role="STORE_OWNER" />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default StoreOwnerLayout;