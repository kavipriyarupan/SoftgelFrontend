import React from "react";
import logo from "../../../assets/antoglobal.png"; // Make sure your logo path is correct

const Footer = () => {
  return (
    <footer className="bg-white border-t border-blue-900 text-blue-900 text-sm flex justify-center items-center py-2">
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-6" />
        <p className="ml-1">© 2025 All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
