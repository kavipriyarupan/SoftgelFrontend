import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import axios from 'axios';
import LV from "../../assets/LV.png";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/context/Authcontext';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/auth/login/', {
        user_id: userId,
        password: password,
      });

      if (response.status === 200) {
        const userData = {
          ...response.data,
          role_id: response.data.role // ✅ normalize key
        };

        login(userData); // store in context and localStorage
        alert('✅ Login successful!');
        navigate('/account');
      } else {
        alert('❌ Login failed!');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed! Please check User ID or Password';
      alert(`❌ ${errorMessage}`);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-white shadow-2xl rounded-xl flex flex-col md:flex-row w-full max-w-4xl p-6 md:p-0">
        {/* Left Image */}
        <div className="flex items-center justify-center md:w-1/2 bg-white rounded-t-xl md:rounded-l-xl md:rounded-tr-none p-6">
          <img src={LV} alt="Login Illustration" className="w-60 h-60 object-contain" />
        </div>

        {/* Right Form */}
        <div className="flex flex-col justify-center md:w-1/2 p-6">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">LOGIN</h2>

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* User ID */}
            <div>
              <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-1">
                User ID
              </label>
              <input
                type="text"
                id="userId"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="Enter your User ID"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-900 text-white font-medium py-2 rounded-md transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;