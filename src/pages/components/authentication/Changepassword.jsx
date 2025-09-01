import React, { useState } from "react";
import { LockKeyhole } from "lucide-react";
import axios from "axios";
import { useAuth } from "../context/Authcontext";

const ChangePassword = () => {
  const { user } = useAuth(); // ✅ Hook used at top level
  const user_id = user?.user_id;

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user_id) {
      alert("User not logged in.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/users/user/post/change-password/", {
        user_id,
        current_password: form.currentPassword,
        new_password: form.newPassword,
        confirm_password: form.confirmPassword,
      });

      alert(res.data.message);
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      const errMsg = error.response?.data?.error || "Something went wrong.";
      alert(errMsg);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-4">
      {/* Title outside the card */}
      <div className="flex items-center text-2xl font-bold mb-4 space-x-2">
        <span>My Account</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | Change Password</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <LockKeyhole className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>

      {/* Card */}
      <div className="p-6 bg-white rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Current Password
            </label>
            <input
              type="password"
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              New Password
            </label>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Confirm New Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
