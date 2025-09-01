import React, { useState, useEffect } from "react";
import { ListTodo } from "lucide-react";

const UserStatus = () => {
  const [users, setUsers] = useState([]);
  const [passwords, setPasswords] = useState({});

  // Fetch user list from backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/user/users/");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users list", err);
        alert("Error fetching users");
      }
    };
    fetchUsers();
  }, []);

  // Toggle lock/unlock
  const toggleLock = async (user) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/ad/toggle-block-status/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.user_id,
          is_block: !user.is_block,
        }),
      });
      if (!res.ok) throw await res.json();
      setUsers((prev) =>
        prev.map((u) =>
          u.user_id === user.user_id ? { ...u, is_block: !user.is_block } : u
        )
      );
    } catch (err) {
      alert(err.error || "Failed to toggle lock status");
    }
  };

  // Permanent block
  const blockUser = async (user) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/ad/toggle-block-status/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.user_id,
          is_permanent_block: true,
        }),
      });
      if (!res.ok) throw await res.json();
      setUsers((prev) =>
        prev.map((u) =>
          u.user_id === user.user_id ? { ...u, is_permanent_block: true } : u
        )
      );
    } catch (err) {
      alert(err.error || "Failed to block user");
    }
  };

  // Admin password reset
  const handleChangePassword = async (user) => {
    const newPass = passwords[user.user_id];
    if (!newPass) return alert("Enter new password");

    try {
      const res = await fetch("http://127.0.0.1:8000/ad/admin-reset-password/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.user_id,
          new_password: newPass,
        }),
      });
      const result = await res.json();
      if (!res.ok) throw result;
      alert(`Password for ${user.username} reset`);
      setPasswords((prev) => ({ ...prev, [user.user_id]: "" }));
    } catch (err) {
      alert(err.error || "Failed to reset password");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center text-2xl font-bold mb-6 space-x-2">
        <span>User Control</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | User Status</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <ListTodo className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>

      <div className="overflow-x-auto border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-2">User Name</th>
              <th className="p-2">Enabled</th>
              <th className="p-2">Lock / Unlock</th>
              <th className="p-2">Permanent Block</th>
              <th className="p-2">Admin Reset Password</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={idx} className="border-t hover:bg-gray-50">
                <td className="p-2">{u.username}</td>
                <td className="p-2">{u.is_block ? "False" : "True"}</td>
                <td className="p-2">
                  <button
                    onClick={() => toggleLock(u)}
                    className="px-2 py-1 bg-blue-200 rounded hover:bg-blue-500"
                  >
                    {u.is_block ? "Unlock" : "Lock"}
                  </button>
                </td>
                <td className="p-2">
                  <button
                    disabled={u.is_permanent_block}
                    onClick={() => blockUser(u)}
                    className={`px-2 py-1 rounded ${
                      u.is_permanent_block
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-200 hover:bg-red-500"
                    }`}
                  >
                    {u.is_permanent_block ? "Blocked" : "Block"}
                  </button>
                </td>
                <td className="p-2 flex items-center gap-2">
                  <input
                    type="password"
                    placeholder="New Password"
                    className="border px-2 py-1 rounded text-sm"
                    value={passwords[u.user_id] || ""}
                    onChange={(e) =>
                      setPasswords({ ...passwords, [u.user_id]: e.target.value })
                    }
                  />
                  <button
                    onClick={() => handleChangePassword(u)}
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-400"
                  >
                    Reset
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserStatus;
