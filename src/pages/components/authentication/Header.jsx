import React from "react";
import { useAuth } from "../context/Authcontext";
import Logo from "../../../assets/antoglobal.png";

const Header = () => {
  const { user } = useAuth();
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Convert role from number/string to readable label
  const getRoleLabel = (role) => {
    if (role === 1 || role === "1") return "Admin";
    if (role === 2 || role === "2") return "User";
    return "Guest";
  };

  const roleLabel = getRoleLabel(user?.role);
  const formattedDate = time.toLocaleDateString();

  return (
    <header className="bg-white text-red-700 flex justify-between items-center px-4 shadow-md h-12">
      {/* Left: User role */}
      <div className="px-4 py-1.5 rounded-lg border border-blue-600 bg-blue-50 text-blue-700 shadow-sm text-sm font-medium tracking-wide">
  {roleLabel}
</div>


     {/* Center: Logo and Title */}
<div className="flex items-center gap-4 text-center mx-auto">
  <img
    src={Logo}
    alt="Logo"
    className="h-10 w-10 object-contain rounded-md shadow-sm border border-gray-200"
  />
<h1 className="text-xl font-semibold text-blue-900 tracking-tight relative z-10">
  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-800 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
    21 CFR TRACK VAULT
  </span>
</h1>

</div>


      {/* Right: Time and Date */}
      <div className="flex items-center gap-3">
  <div className="px-4 py-1.5 rounded-lg border border-red-600 bg-red-50 text-red-700 shadow-sm text-sm font-medium tracking-wide">
    {time.toLocaleTimeString()}
  </div>
  <div className="px-4 py-1.5 rounded-lg border border-yellow-400 bg-yellow-50 text-yellow-700 shadow-sm text-sm font-medium tracking-wide">
    {formattedDate}
  </div>
</div>

    </header>
  );
};

export default Header;
