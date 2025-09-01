import React, { useState, useEffect } from "react";
import { History } from "lucide-react";

const UserLoginHistory = () => {
  const [selectedUser, setSelectedUser] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [displayHistory, setDisplayHistory] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/user/users/");
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        alert("Failed to fetch user list");
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedUser) params.append("username", selectedUser);
      if (fromDate) params.append("from_date", fromDate);
      if (toDate) params.append("to_date", toDate);

      const response = await fetch(`http://127.0.0.1:8000/user/user-activity/?${params.toString()}`);
      const data = await response.json();

      if (response.ok) {
        setDisplayHistory(data);
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      alert("Failed to fetch data.");
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-12 px-4">
      {/* Title section moved above card */}
      <div className="flex items-center text-2xl font-bold mb-6 space-x-2">
        <span>User Control</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | User Login/Logout History</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <History className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>

      {/* Card */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6 justify-center">
          <div>
            <label className="block text-sm font-medium mb-1">Select User</label>
            <select
              className="border border-gray-300 rounded px-3 py-2"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              <option value="">-- Select --</option>
              {users.map((user) => (
                <option key={user.user_id} value={user.username}>
                  {user.username}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">From</label>
            <input
              type="date"
              className="border border-gray-300 rounded px-3 py-2"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">To</label>
            <input
              type="date"
              className="border border-gray-300 rounded px-3 py-2"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div className="flex items-end">
            <button
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>

        {/* History Table */}
        <div className="overflow-x-auto mt-4">
          <table className="min-w-full border text-sm text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2">S.No</th>
                <th className="border px-4 py-2">Username</th>
                <th className="border px-4 py-2">Date & Time</th>
                <th className="border px-4 py-2">Activity</th>
              </tr>
            </thead>
            <tbody>
              {displayHistory.length > 0 ? (
                displayHistory.map((log, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border px-4 py-2">{index + 1}</td>
                    <td className="border px-4 py-2">{log.username}</td>
                    <td className="border px-4 py-2">{log.datetime}</td>
                    <td className="border px-4 py-2">{log.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="border px-4 py-2 text-center" colSpan="4">
                    No records to display
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserLoginHistory;
