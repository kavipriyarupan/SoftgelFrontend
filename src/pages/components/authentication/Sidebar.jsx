import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/Authcontext";
import { useState, useEffect } from "react";
import logo from "../../../assets/antoglobal.png";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isUserControlOpen, setIsUserControlOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isReportsOpen, setIsReportsOpen] = useState(false);
  const [dbList, setDbList] = useState([]);

  const navClass = (path) =>
    location.pathname === path
      ? "bg-white text-blue-900 font-semibold"
      : "text-white hover:border hover:border-white";

  // Fetch accessible databases for the logged-in user
  useEffect(() => {
    if (user?.user_id) {
      fetch(`http://127.0.0.1:8000/user/accessible-dbs/${user.user_id}/`)
        .then((res) => res.json())
        .then((data) => {
          // Validate that data is an array
          setDbList(Array.isArray(data) ? data : []);
        })
        .catch((err) => {
          console.error("Error fetching accessible DBs:", err);
          setDbList([]); // Fallback to empty list on error
        });
    } else {
      setDbList([]); // No user, no databases
    }
  }, [user]);

  return (
    <div className="w-64 h-screen bg-[#0A185F] shadow-lg flex flex-col">
      {/* Top Logo/User Info */}
      <div className="p-4">
        <div className="flex flex-col items-center mb-3">
          <div className="bg-white rounded-full p-2 shadow-md mb-2">
            <img src={logo} alt="Logo" className="h-20 w-20 object-contain" />
          </div>
          <p className="text-white text-sm font-medium">
            Logged in as: {user?.role_id === 1 ? "Admin" : "User"}
          </p>
        </div>
        <hr className="border-t border-white" />
      </div>

      {/* Sidebar Nav */}
      <div className="flex-1 overflow-y-auto scrollbar-hide p-4 pt-0">
        <h2 className="text-xl font-bold mb-4 text-white">Dashboards</h2>
        <ul className="space-y-2">
          {/* My Account */}
          <li>
            <button
              onClick={() => setIsAccountOpen(!isAccountOpen)}
              className="w-full text-left p-2 rounded font-medium text-white hover:border hover:border-white"
            >
              My Account {isAccountOpen ? "▲" : "▼"}
            </button>
          </li>
          {isAccountOpen && (
            <>
              <li>
                <Link
                  to="/account"
                  className={`block p-2 rounded pl-6 ${navClass("/account")}`}
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  to="/change-password"
                  className={`block p-2 rounded pl-6 ${navClass("/change-password")}`}
                >
                  Change Password
                </Link>
              </li>
            </>
          )}

          {/* Reports Dropdown with Dynamic DB list */}
          <li>
            <button
              onClick={() => setIsReportsOpen(!isReportsOpen)}
              className="w-full text-left p-2 rounded font-medium text-white hover:border hover:border-white"
            >
              Reports {isReportsOpen ? "▲" : "▼"}
            </button>
          </li>
          {isReportsOpen && (
            <>
              {dbList.length > 0 ? (
                dbList.map((db) => (
                  <li key={db}>
                    <Link
                      to={`/report/${db}`}
                      className={`block p-2 rounded pl-6 ${navClass(`/report/${db}`)}`}
                    >
                      {db}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="p-2 pl-6 text-white">No databases available</li>
              )}
            </>
          )}

          {/* Admin-only User Control */}
          {user?.role_id === 1 && (
            <>
              <li>
                <button
                  onClick={() => setIsUserControlOpen(!isUserControlOpen)}
                  className="w-full text-left p-2 rounded font-medium text-white hover:border hover:border-white"
                >
                  User Control {isUserControlOpen ? "▲" : "▼"}
                </button>
              </li>
              {isUserControlOpen && (
                <>
                  <li>
                    <Link
                      to="/register-user"
                      className={`block p-2 rounded pl-6 ${navClass("/register-user")}`}
                    >
                      Register User
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/user-page-access"
                      className={`block p-2 rounded pl-6 ${navClass("/user-page-access")}`}
                    >
                      User Page Access
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/user-status"
                      className={`block p-2 rounded pl-6 ${navClass("/user-status")}`}
                    >
                      User Status
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/user-history"
                      className={`block p-2 rounded pl-6 ${navClass("/user-history")}`}
                    >
                      User History
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/user-activity"
                      className={`block p-2 rounded pl-6 ${navClass("/user-activity")}`}
                    >
                      User Activities
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/all-users"
                      className={`block p-2 rounded pl-6 ${navClass("/all-users")}`}
                    >
                      Users List
                    </Link>
                  </li>
                </>
              )}
            </>
          )}

          {/* Logout */}
          <li>
            <button
              onClick={logout}
              className="block p-2 rounded text-white hover:border hover:border-white"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;