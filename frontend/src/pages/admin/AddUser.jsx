import React, {
  useState,
} from "react";

import toast from "react-hot-toast";

import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

const AddUser = () => {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      address: "",
      password: "",
      role: "USER",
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
          "/admin/users",
          formData
        );

        toast.success(
          "User Created Successfully"
        );

        setFormData({
          name: "",
          email: "",
          address: "",
          password: "",
          role: "USER",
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
        Add User
      </h1>

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-white p-6 rounded shadow space-y-4"
      >
        <input
          name="name"
          placeholder="Name"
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
          placeholder="Email"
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
          placeholder="Address"
          value={
            formData.address
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={
            formData.password
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        />

        <select
          name="role"
          value={
            formData.role
          }
          onChange={
            handleChange
          }
          className="border p-3 w-full"
        >
          <option value="USER">
            User
          </option>

          <option value="ADMIN">
            Admin
          </option>

          <option value="STORE_OWNER">
            Store Owner
          </option>
        </select>

        <button className="bg-blue-600 text-white px-5 py-3 rounded">
          Create User
        </button>
      </form>
    </AdminLayout>
  );
};

export default AddUser;