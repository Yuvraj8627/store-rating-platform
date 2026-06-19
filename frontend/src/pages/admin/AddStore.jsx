import React, {
  useState,
} from "react";

import toast from "react-hot-toast";

import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

const AddStore = () => {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      address: "",
      owner_id: "",
    });

  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await API.post(
          "/admin/stores",
          formData
        );

        toast.success(
          "Store Created Successfully"
        );

        setFormData({
          name: "",
          email: "",
          address: "",
          owner_id: "",
        });
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Error"
        );
      }
    };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-5">
        Add Store
      </h1>

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-white p-6 rounded shadow space-y-4"
      >
        <input
          name="name"
          placeholder="Store Name"
          value={
            formData.name
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        />

        <input
          name="email"
          placeholder="Store Email"
          value={
            formData.email
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        />

        <textarea
          name="address"
          placeholder="Store Address"
          value={
            formData.address
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        />

        <input
          name="owner_id"
          placeholder="Store Owner User ID"
          value={
            formData.owner_id
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        />

        <button className="bg-green-600 text-white px-5 py-3 rounded">
          Create Store
        </button>
      </form>
    </AdminLayout>
  );
};

export default AddStore;