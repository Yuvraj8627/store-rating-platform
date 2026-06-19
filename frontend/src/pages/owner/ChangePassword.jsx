import React, {
  useState,
} from "react";

import toast from "react-hot-toast";

import StoreOwnerLayout from "../../layouts/StoreOwnerLayout";

import {
  useAuth,
} from "../../context/AuthContext";

const ChangePassword = () => {
  const {
    changePassword,
  } = useAuth();

  const [formData, setFormData] =
    useState({
      oldPassword: "",
      newPassword: "",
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

      const result =
        await changePassword(
          formData.oldPassword,
          formData.newPassword
        );

      if (!result.success) {
        return toast.error(
          result.message
        );
      }

      toast.success(
        result.message
      );

      setFormData({
        oldPassword: "",
        newPassword: "",
      });
    };

  return (
    <StoreOwnerLayout>
      <div className="bg-white shadow rounded-lg p-6 max-w-xl">
        <h1 className="text-3xl font-bold mb-6">
          Change Password
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-4"
        >
          <div>
            <label className="block mb-1 font-medium">
              Old Password
            </label>

            <input
              type="password"
              name="oldPassword"
              value={
                formData.oldPassword
              }
              onChange={
                handleChange
              }
              className="w-full border rounded p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              New Password
            </label>

            <input
              type="password"
              name="newPassword"
              value={
                formData.newPassword
              }
              onChange={
                handleChange
              }
              className="w-full border rounded p-3"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-700"
          >
            Update Password
          </button>
        </form>
      </div>
    </StoreOwnerLayout>
  );
};

export default ChangePassword;