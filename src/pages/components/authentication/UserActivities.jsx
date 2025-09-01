import React, { useState, useEffect } from "react";
import { NotebookPen } from "lucide-react";
import axios from "axios";
import { useAuth } from "../context/Authcontext";

const UserActivities = () => {
  const { user } = useAuth();
  const [selectedUser, setSelectedUser] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [users, setUsers] = useState([]);

  // Fetch users for admin dropdown
  useEffect(() => {
    if (user?.role_id === 1) {
      axios.get("http://127.0.0.1:8000/user/users/")
        .then((res) => {
          setUsers(res.data.map((u) => u.username));
        })
        .catch((err) => console.error("Error fetching users:", err));
    }
  }, [user]);

  // Fetch report download activities
  const fetchActivities = () => {
    const params = {
      from_date: fromDate,
      to_date: toDate,
      is_admin: user?.role_id === 1,
      user_id: user?.user_id,
    };
    if (user?.role_id === 1 && selectedUser) {
      params.username = selectedUser;
    }

    axios.get("http://127.0.0.1:8000/user/report-download-history/", { params })
      .then((res) => {
        setFilteredData(res.data);
      })
      .catch((err) => {
        console.error("Error fetching report download history:", err);
        setFilteredData([]);
      });
  };

  // Fetch on mount and when filters change
  useEffect(() => {
    if (user?.user_id) {
      fetchActivities();
    }
  }, [user, selectedUser, fromDate, toDate]);

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <div className="flex items-center text-2xl font-bold mb-6 space-x-2">
        <span>User Control</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | Report Download Activities</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <NotebookPen className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>

      {/* Filter Section */}
      <div className="flex flex-wrap items-center gap-4 mb-4">
        {user?.role_id === 1 && (
          <>
            <label className="text-sm font-medium text-gray-700">Choose User :</label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="border border-gray-400 rounded px-2 py-1 text-sm"
            >
              <option value="">All</option>
              {users.map((username) => (
                <option key={username} value={username}>{username}</option>
              ))}
            </select>
          </>
        )}
        <label className="text-sm font-medium text-gray-700">From Date :</label>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="border border-gray-400 rounded px-2 py-1 text-sm"
        />
        <label className="text-sm font-medium text-gray-700">To Date :</label>
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="border border-gray-400 rounded px-2 py-1 text-sm"
        />
        <button
          onClick={fetchActivities}
          className="bg-blue-800 text-white text-sm px-4 py-1 rounded hover:bg-blue-900"
        >
          Search
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-300">
        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-blue-900 border-b border-gray-300">
            <tr>
              <th className="text-left px-3 py-2 border-r border-gray-300 font-semibold text-white">Username</th>
              <th className="text-left px-3 py-2 font-semibold text-white">Event Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((activity, idx) => (
              <tr key={idx} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-3 py-2 border-r border-gray-200">{activity.username}</td>
                <td className="px-3 py-2">
                  {activity.status} - {activity.details} at {activity.datetime}
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan="2" className="text-center text-gray-500 py-4">
                  No report download activity found for the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserActivities;