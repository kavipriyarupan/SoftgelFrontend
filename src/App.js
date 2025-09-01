// File: src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./pages/components/context/Authcontext";
import ProtectedRoute from "../src/ProtectedRoute";
import MainLayout from "./pages/components/authentication/MainLayout";

import Login from "./pages/components/Login";
import RegisterUser from "./pages/components/authentication/Registeruser";
import Myaccount from "./pages/components/authentication/Myaccount";
import Report from "./pages/components/authentication/Report";
import ChangePassword from "./pages/components/authentication/Changepassword";
import UserPageAccess from "./pages/components/authentication/Useraccess";
import UserStatus from "./pages/components/authentication/Userstatus";
import UserActivities from "./pages/components/authentication/UserActivities";
import UserLoginHistory from "./pages/components/authentication/UserLoginHistory";
import AllUsers from "./pages/components/authentication/Allusers";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Routes>
                    {/* Accessible by both Admin & User */}
                    <Route
                      path="account"
                      element={
                        <ProtectedRoute allowedRoles={[1, 2]}>
                          <Myaccount />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="report/:dbName"
                      element={
                        <ProtectedRoute allowedRoles={[1, 2]}>
                          <Report />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="change-password"
                      element={
                        <ProtectedRoute allowedRoles={[1, 2]}>
                          <ChangePassword />
                        </ProtectedRoute>
                      }
                    />

                    {/* Admin-only routes */}
                    <Route
                      path="register-user"
                      element={
                        <ProtectedRoute allowedRoles={[1]}>
                          <RegisterUser />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="user-page-access"
                      element={
                        <ProtectedRoute allowedRoles={[1]}>
                          <UserPageAccess />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="user-status"
                      element={
                        <ProtectedRoute allowedRoles={[1]}>
                          <UserStatus />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="user-activity"
                      element={
                        <ProtectedRoute allowedRoles={[1]}>
                          <UserActivities />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="user-history"
                      element={
                        <ProtectedRoute allowedRoles={[1]}>
                          <UserLoginHistory />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="all-users"
                      element={
                        <ProtectedRoute allowedRoles={[1]}>
                          <AllUsers />
                        </ProtectedRoute>
                      }
                    />
                  </Routes>
                </MainLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
