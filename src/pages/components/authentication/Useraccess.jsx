import React, { useEffect, useState } from "react";
import axios from "axios";
import { FileLock, Save } from "lucide-react";
import { FileKey } from "lucide-react";


const UserPageAccess = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [accessList, setAccessList] = useState([]);

  // ✅ Fetch all users
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/user/users/")
      .then(res => {
        setUsers(res.data.map(user => user.user_id));
      })
      .catch(err => console.error("Error fetching users:", err));
  }, []);

  // ✅ Fetch user's page access when user changes
  useEffect(() => {
    if (selectedUser) {
      axios.get(`http://127.0.0.1:8000/user/user-access/${selectedUser}/`)
        .then(res => {
          setAccessList(res.data); // [{id, page, hasAccess}]
        })
        .catch(err => console.error("Error fetching access:", err));
    }
  }, [selectedUser]);

  // ✅ Toggle checkbox
  const toggleAccess = (index) => {
    const updated = [...accessList];
    updated[index].hasAccess = !updated[index].hasAccess;
    setAccessList(updated);
  };

  // ✅ Save updated access
  const handleSave = () => {
    axios.post("http://127.0.0.1:8000/user/update-access/", {
      user_id: selectedUser,
      access_list: accessList,
    })
      .then(() => alert("Access updated successfully"))
      .catch(() => alert("Error updating access"));
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      {/* Title above the card */}
      <div className="flex items-center text-2xl font-bold mb-6 space-x-2">
        <span>User Control</span>
        <span className="text-blue-800 flex items-center space-x-2">
          <span> | Page Access</span>
          <span className="bg-blue-800 p-2 rounded-full">
            <FileLock className="w-6 h-6 text-white" />
          </span>
        </span>
      </div>


      {/* Card starts here */}
      <div className="p-6 bg-white shadow-md rounded-lg">
        <div className="flex items-center text-xl font-semibold mb-6 space-x-2 text-blue-800">
          <span className="bg-blue-800 p-2 rounded-full">
            <FileKey className="w-4 h-4 text-white" />
          </span>
          <span>Manage Access</span>
        </div>

        {/* User dropdown */}
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          className="w-full mb-6 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select a user</option>
          {users.map(user => (
            <option key={user} value={user}>{user}</option>
          ))}
        </select>

        {/* Access checkboxes */}
        {accessList.length > 0 && (
          <div className="space-y-3 mb-6">
            {accessList.map((item, index) => (
              <label key={item.id} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={item.hasAccess}
                  onChange={() => toggleAccess(index)}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <span className="capitalize text-gray-700">{item.page}</span>
              </label>
            ))}
          </div>
        )}

        {/* Save button */}
        {selectedUser && (
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <Save className="w-5 h-5" /> Save Access
          </button>
        )}
      </div>
    </div>
  );
};

export default UserPageAccess;
