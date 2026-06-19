import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import {
FaUser,
FaEnvelope,
FaMapMarkerAlt,
FaLock,
} from "react-icons/fa";

export default function Register() {
const navigate = useNavigate();
const { register } = useAuth();

const [formData, setFormData] = useState({
name: "",
email: "",
address: "",
password: "",
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]:
e.target.value,
});
};

const handleSubmit = async (e) => {
e.preventDefault();


const result =
  await register(formData);

if (result.success) {
  toast.success(
    "Registration Successful"
  );

  navigate("/login");
} else {
  toast.error(
    result.message
  );
}


};

return ( <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 px-4"> <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-2xl"> <h2 className="text-3xl font-bold text-center mb-6">
Create Account </h2>


    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label className="font-medium">
          Full Name
        </label>

        <div className="flex items-center border rounded-lg px-3 mt-1">
          <FaUser />

          <input
            type="text"
            name="name"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
            placeholder="Enter Full Name"
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="font-medium">
          Email
        </label>

        <div className="flex items-center border rounded-lg px-3 mt-1">
          <FaEnvelope />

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
        <label className="font-medium">
          Address
        </label>

        <div className="flex items-start border rounded-lg px-3 mt-1">
          <FaMapMarkerAlt className="mt-4" />

          <textarea
            rows="4"
            name="address"
            value={
              formData.address
            }
            onChange={
              handleChange
            }
            placeholder="Enter Address"
            className="w-full p-3 outline-none resize-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="font-medium">
          Password
        </label>

        <div className="flex items-center border rounded-lg px-3 mt-1">
          <FaLock />

          <input
            type="password"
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
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
      >
        Register
      </button>

      <p className="text-center">
        Already have an
        account?{" "}
        <Link
          to="/login"
          className="text-purple-600 font-semibold"
        >
          Login
        </Link>
      </p>
    </form>
  </div>
</div>


);
}
