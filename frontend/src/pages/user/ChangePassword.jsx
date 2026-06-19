import React, {
  useState,
} from "react";

import toast from "react-hot-toast";

import UserLayout from "../../layouts/UserLayout";

import {
  useAuth,
} from "../../context/AuthContext";

const ChangePassword =
  () => {
    const {
      changePassword,
    } = useAuth();

    const [
      formData,
      setFormData,
    ] = useState({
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

        if (
          !result.success
        ) {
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
      <UserLayout>
        <div className="bg-white p-6 rounded-lg shadow max-w-lg">
          <h1 className="text-3xl font-bold mb-5">
            Change Password
          </h1>

          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-4"
          >
            <input
              type="password"
              name="oldPassword"
              placeholder="Old Password"
              value={
                formData.oldPassword
              }
              onChange={
                handleChange
              }
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={
                formData.newPassword
              }
              onChange={
                handleChange
              }
              className="border p-3 rounded w-full"
              required
            />

            <button className="bg-blue-600 text-white px-5 py-3 rounded">
              Update Password
            </button>
          </form>
        </div>
      </UserLayout>
    );
  };

export default ChangePassword;