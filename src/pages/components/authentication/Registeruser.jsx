import React, { useEffect, useState } from "react";
import { UserPlusIcon } from "@heroicons/react/24/outline";
import axios from "axios";

export default function CreateAccountPage() {
  const [form, setForm] = useState({
    username: "",
    user_id: "",           // ✅ Fixed field name
    password: "",
    confirmPassword: "",
    reminderDays: 45,
    pageAccess: [],
    is_block: false,
    created_by: 1,         // ✅ Temporary until auth is set up
  });

  const [pageList, setPageList] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/user/pages/").then((res) => {
      setPageList(res.data);
    });
  }, []);

  const handleCheckboxChange = (id) => {
    setForm((prev) => {
      const exists = prev.pageAccess.includes(id);
      return {
        ...prev,
        pageAccess: exists
          ? prev.pageAccess.filter((pageId) => pageId !== id)
          : [...prev.pageAccess, id],
      };
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        username: form.username,
        user_id: form.user_id,
        password: form.password,
        reminderDays: form.reminderDays,
        is_block: form.is_block,
        page_access: form.pageAccess,
        created_by: form.created_by,
      };

      const res = await axios.post("http://127.0.0.1:8000/user/users/", payload);
      console.log("User Created:", res.data);
      alert("User successfully created!");
    } catch (err) {
      console.error("Error creating user:", err);
      alert("Error occurred during user creation.");
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex items-center text-2xl font-bold mb-6 space-x-2">
        <span>User Control</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | Register a New User</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <UserPlusIcon className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-center">
          <div className="space-y-4 w-full max-w-sm">
            <div>
              <label className="block font-medium">Username</label>
              <input
                name="username"
                type="text"
                className="w-full px-4 py-2 border rounded-md"
                value={form.username}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block font-medium">User ID</label>
              <input
                type="text"
                name="user_id" // ✅ Fixed name
                value={form.user_id}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block font-medium">Password</label>
              <input
                name="password"
                type="password"
                className="w-full px-4 py-2 border rounded-md"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block font-medium">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                className="w-full px-4 py-2 border rounded-md"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block font-medium">Password Reminder Days</label>
              <select
                name="reminderDays"
                value={form.reminderDays}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md"
              >
                <option value={30}>30 Days</option>
                <option value={45}>45 Days</option>
              </select>
            </div>
            <div className="flex items-center space-x-2 mt-4">
              <input
                type="checkbox"
                name="is_block"
                checked={form.is_block}
                onChange={handleChange}
              />
              <label className="font-medium">Is Blocked</label>
            </div>
          </div>
        </div>

        {/* Page Access Table */}
        <div className="overflow-x-auto">
          <table className="w-full border text-sm">
            <thead>
              <tr className="bg-blue-900 text-left text-white">
                <th className="p-2">ID</th>
                <th className="p-2">Page Name</th>
                <th className="p-2">Access</th>
              </tr>
            </thead>
            <tbody>
              {pageList.map((page) => (
                <tr key={page.id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{page.id}</td>
                  <td className="p-2">{page.db_name}</td>
                  <td className="p-2">
                    <input
                      type="checkbox"
                      checked={form.pageAccess.includes(page.id)}
                      onChange={() => handleCheckboxChange(page.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 text-right">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
