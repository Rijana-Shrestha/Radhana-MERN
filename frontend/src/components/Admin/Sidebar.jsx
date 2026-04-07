import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaShoppingBag,
  FaBox,
  FaUsers,
  FaFileInvoice,
  FaFileAlt,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaEnvelope,
  FaImages,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const AdminSidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { path: "/admin", icon: FaTachometerAlt, label: "Dashboard" },
    { path: "/admin/orders", icon: FaShoppingBag, label: "Orders" },
    { path: "/admin/products", icon: FaBox, label: "Products" },
    { path: "/admin/customers", icon: FaUsers, label: "Customers" },
    { path: "/admin/invoices", icon: FaFileInvoice, label: "Invoices" },
    { path: "/admin/estimates", icon: FaFileAlt, label: "Estimates" },
    { path: "/admin/messages", icon: FaEnvelope, label: "Messages" },
    { path: "/admin/gallery", icon: FaImages, label: "Gallery" },
    { path: "/admin/reports", icon: FaChartBar, label: "Reports" },
    { path: "/admin/settings", icon: FaCog, label: "Settings" },
  ];

  return (
    <aside
      className={`bg-gradient-to-b from-gray-900 to-slate-900 text-gray-400 fixed h-full z-50 transition-all duration-300 ${collapsed ? "w-[70px]" : "w-64"}`}
    >
      {/* Brand */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold font-main text-sm">RA</span>
          </div>
          {!collapsed && (
            <div>
              <p className="text-white font-semibold text-sm leading-tight">
                Radhana Art
              </p>
              <p className="text-[10px] text-gray-500">Admin Panel</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500 hover:text-white transition ml-2 flex-shrink-0"
        >
          <FaBars className="text-sm" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${isActive ? "bg-primary/20 text-white border-l-2 border-secondary" : "text-gray-400 hover:bg-white/10 hover:text-white"}`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-3 mb-3">
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              className="w-8 h-8 rounded-full flex-shrink-0"
              alt="Admin"
            />
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">
                Admin User
              </p>
              <p className="text-gray-500 text-[10px] truncate">
                admin@radhanaart.com
              </p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition w-full ${collapsed ? "justify-center" : ""}`}
        >
          <FaSignOutAlt className="w-4 h-4" />
          {!collapsed && <span className="text-sm">Logout</span>}
        </button>
        {!collapsed && (
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 mt-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition text-sm"
          >
            <i className="fas fa-external-link-alt w-4 h-4"></i>
            <span>View Website</span>
          </Link>
        )}
      </div>
    </aside>
  );
};

export default AdminSidebar;
