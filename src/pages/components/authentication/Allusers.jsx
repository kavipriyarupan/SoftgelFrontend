import React, { useState, useEffect } from "react";
import axios from "axios";
import { List } from "lucide-react";

const AllUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/user/users/") // Update with your API endpoint
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, []);

  const getRoleName = (role) => {
    if (role === 1) return "Admin";
    if (role === 2) return "User";
    return "Unknown";
  };

  return (
    <div className="p-4">
      <div className="flex items-center text-2xl font-bold mb-6 space-x-2">
        <span>User Control</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | Users List</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <List className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">User ID</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Role</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Blocked?</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Permanent Block?</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{user.user_id}</td>
                <td className="border border-gray-300 px-4 py-2">{user.username}</td>
                <td className="border border-gray-300 px-4 py-2">{getRoleName(user.role)}</td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.is_block ? "Yes" : "No"}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.is_permanent_block ? "Yes" : "No"}
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-gray-500 py-4">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
