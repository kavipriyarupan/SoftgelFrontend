import React, { useState, useEffect } from "react";
import { useAuth } from "../context/Authcontext";
import { Smile, History } from "lucide-react";
import axios from "axios";

const Myaccount = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState([]);

  const getRoleLabel = (role) => {
    if (role === 1 || role === "1") return "Admin";
    if (role === 2 || role === "2") return "User";
    return "Guest";
  };

  const roleLabel = getRoleLabel(user?.role_id);

  // Fetch ONLY logged-in user's report download activities
  useEffect(() => {
    if (user?.user_id) {
      axios
        .get("http://127.0.0.1:8000/user/report-download-history/", {
          params: { user_id: user.user_id, is_admin: false }, // always force user-only view
        })
        .then((res) => {
          setActivities(res.data);
        })
        .catch((err) => {
          console.error("Error fetching report download history:", err);
          setActivities([]);
        });
    }
  }, [user]);

  return (
    <div className="p-4 space-y-4">
      {/* Welcome Message */}
      <div className="flex items-center text-blue-800 text-xl md:text-2xl font-semibold">
        Welcome back,
        <span className="ml-2 text-blue-900 font-bold">{roleLabel}</span>
        <Smile className="ml-2 w-6 h-6 text-blue-700" />
        <span className="ml-1 text-blue-800 font-medium">!</span>
      </div>

      {/* History Table */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-md p-4">
        <div className="flex items-center gap-2 mb-4 text-blue-700 font-semibold text-lg">
          <History className="w-5 h-5 text-blue-900" />
          <span className="text-blue-900">Your Report Download History</span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="px-4 py-2 border-b text-left">Time</th>
                <th className="px-4 py-2 border-b text-left">Your Activity</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">{item.datetime}</td>
                  <td className="px-4 py-2 border-b">
                    {item.status} - {item.details}
                  </td>
                </tr>
              ))}
              {activities.length === 0 && (
                <tr>
                  <td
                    colSpan="2"
                    className="px-4 py-2 text-center text-gray-500"
                  >
                    No report download history available.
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

export default Myaccount;
