import { useState } from "react";
import {
Link,
useNavigate,
} from "react-router-dom";

import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

import {
FaEnvelope,
FaLock,
FaEye,
FaEyeSlash,
FaStore,
} from "react-icons/fa";

export default function Login() {
const navigate =
useNavigate();

const { login } =
useAuth();

const [showPassword,
setShowPassword] =
useState(false);

const [formData,
setFormData] =
useState({
email: "",
password: "",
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
    await login(
      formData.email,
      formData.password
    );

  if (
    result.success
  ) {
    toast.success(
      "Login Successful"
    );

    const user =
      JSON.parse(
        localStorage.getItem(
          "user"
        )
      );

    if (
      user.role ===
      "ADMIN"
    ) {
      navigate(
        "/admin/dashboard"
      );
    } else if (
      user.role ===
      "STORE_OWNER"
    ) {
      navigate(
        "/owner/dashboard"
      );
    } else {
      navigate(
        "/user/dashboard"
      );
    }
  } else {
    toast.error(
      result.message
    );
  }
};


return ( <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-4"> <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-2xl">


    <div className="flex justify-center mb-4">
      <div className="bg-indigo-100 p-4 rounded-full">
        <FaStore className="text-indigo-600 text-3xl" />
      </div>
    </div>

    <h2 className="text-3xl font-bold text-center text-gray-800">
      Login Page
    </h2>

    <p className="text-center text-gray-500 mt-2 mb-6">
      Login to your account
    </p>

    <form
      onSubmit={
        handleSubmit
      }
      className="space-y-5"
    >
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email
        </label>

        <div className="flex items-center border border-gray-300 rounded-xl px-3">
          <FaEnvelope className="text-gray-400" />

          <input
            type="email"
            name="email"
            value={
              formData.email
            }
            onChange={
              handleChange
            }
            placeholder="Enter Email"
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Password
        </label>

        <div className="flex items-center border border-gray-300 rounded-xl px-3">
          <FaLock className="text-gray-400" />

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            name="password"
            value={
              formData.password
            }
            onChange={
              handleChange
            }
            placeholder="Enter Password"
            className="w-full p-3 outline-none"
            required
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
          >
            {showPassword ? (
              <FaEyeSlash />
            ) : (
              <FaEye />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700"
      >
        Login
      </button>
    </form>

    <p className="text-center mt-5">
      Don't have an
      account?{" "}
      <Link
        to="/register"
        className="text-indigo-600 font-semibold"
      >
        Register Now
      </Link>
    </p>
  </div>
</div>


);
}
