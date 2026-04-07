import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaShoppingBag,
  FaBox,
  FaUsers,
  FaEnvelope,
  FaRupeeSign,
  FaStar,
  FaEye,
  FaFileInvoice,
  FaFileAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import AdminSidebar from "../../components/Admin/Sidebar";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, ordersRes] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/orders?limit=5"),
      ]);
      if (statsRes.data.success) setStats(statsRes.data.stats);
      if (ordersRes.data.success) setRecentOrders(ordersRes.data.orders);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const statCards = [
    {
      title: "Total Orders",
      value: stats?.totalOrders || 0,
      icon: FaShoppingBag,
      color: "blue",
      change: "+12%",
      bgColor: "bg-blue-50",
      textColor: "text-primary",
    },
    {
      title: "Total Products",
      value: stats?.totalProducts || 0,
      icon: FaBox,
      color: "pink",
      change: "+5%",
      bgColor: "bg-pink-50",
      textColor: "text-secondary",
    },
    {
      title: "Total Customers",
      value: stats?.totalUsers || 0,
      icon: FaUsers,
      color: "green",
      change: "+8%",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      title: "New Messages",
      value: stats?.totalMessages || 0,
      icon: FaEnvelope,
      color: "amber",
      change: "unread",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
    },
  ];

  const getStatusBadge = (status) => {
    const badges = {
      Pending: "bg-yellow-100 text-yellow-800",
      Processing: "bg-blue-100 text-blue-800",
      Shipped: "bg-purple-100 text-purple-800",
      Delivered: "bg-green-100 text-green-800",
      Cancelled: "bg-red-100 text-red-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          {/* Top Bar */}
          <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-40">
            <div>
              <h1 className="font-main text-xl text-gray-800">Dashboard</h1>
              <p className="font-sub text-xs text-gray-400 mt-0.5">
                Welcome back, {user?.firstName}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-gray-500 hover:text-primary transition rounded-xl hover:bg-gray-50">
                <i className="fas fa-bell text-xl"></i>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-2 pl-2 border-l border-gray-100">
                <img
                  src={`https://randomuser.me/api/portraits/men/1.jpg`}
                  className="w-9 h-9 rounded-full border-2 border-primary/20"
                  alt="Admin"
                />
                <span className="font-sub text-sm text-gray-700 hidden md:block font-medium">
                  {user?.firstName}
                </span>
              </div>
            </div>
          </header>

          <main className="p-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
              {statCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className={`w-12 h-12 ${card.bgColor} rounded-2xl flex items-center justify-center`}
                    >
                      <card.icon className={`${card.textColor} text-xl`} />
                    </div>
                    <span
                      className={`font-sub text-xs ${card.change === "unread" ? "text-amber-600 bg-amber-50" : "text-green-600 bg-green-50"} px-2 py-0.5 rounded-full font-medium`}
                    >
                      {card.change}
                    </span>
                  </div>
                  <p className="font-sub text-gray-400 text-xs mb-1">
                    {card.title}
                  </p>
                  <p className="font-main text-3xl font-bold text-gray-800">
                    {card.value.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Monthly Revenue Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="flex justify-between items-center px-6 py-4 border-b border-gray-50">
                  <h2 className="font-main text-lg text-gray-800">
                    Recent Orders
                  </h2>
                  <Link
                    to="/admin/orders"
                    className="font-sub text-xs text-primary hover:text-secondary transition font-medium"
                  >
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                          Order ID
                        </th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                          Customer
                        </th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                          Amount
                        </th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr
                          key={order._id}
                          className="border-b border-gray-50 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4 font-semibold text-primary text-sm">
                            {order.orderNumber}
                          </td>
                          <td className="py-3 px-4 text-gray-600 text-sm">
                            {order.user?.firstName ||
                              order.guestInfo?.firstName}{" "}
                            {order.user?.lastName || order.guestInfo?.lastName}
                          </td>
                          <td className="py-3 px-4 font-semibold text-gray-800 text-sm">
                            Rs. {order.total.toLocaleString()}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(order.orderStatus)}`}
                            >
                              {order.orderStatus}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <Link
                              to={`/admin/orders/${order._id}`}
                              className="text-primary hover:text-secondary text-sm"
                            >
                              <FaEye />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-sm p-5">
                <h2 className="font-main text-lg text-gray-800 mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  <Link
                    to="/admin/invoices"
                    className="w-full flex items-center gap-3 bg-primary/5 hover:bg-primary text-primary hover:text-white p-3.5 rounded-xl transition-all group"
                  >
                    <div className="w-9 h-9 bg-primary/10 group-hover:bg-white/20 rounded-lg flex items-center justify-center">
                      <FaFileInvoice className="text-sm" />
                    </div>
                    <div className="text-left">
                      <p className="font-sub text-sm font-semibold">
                        New Tax Invoice
                      </p>
                      <p className="font-sub text-xs opacity-60">
                        Create VAT invoice
                      </p>
                    </div>
                    <i className="fas fa-arrow-right ml-auto text-xs"></i>
                  </Link>
                  <Link
                    to="/admin/estimates"
                    className="w-full flex items-center gap-3 bg-secondary/5 hover:bg-secondary text-secondary hover:text-white p-3.5 rounded-xl transition-all group"
                  >
                    <div className="w-9 h-9 bg-secondary/10 group-hover:bg-white/20 rounded-lg flex items-center justify-center">
                      <FaFileAlt className="text-sm" />
                    </div>
                    <div className="text-left">
                      <p className="font-sub text-sm font-semibold">
                        New Estimate
                      </p>
                      <p className="font-sub text-xs opacity-60">
                        Create quotation
                      </p>
                    </div>
                    <i className="fas fa-arrow-right ml-auto text-xs"></i>
                  </Link>
                  <Link
                    to="/admin/products"
                    className="w-full flex items-center gap-3 bg-green-50 hover:bg-green-600 text-green-700 hover:text-white p-3.5 rounded-xl transition-all group"
                  >
                    <div className="w-9 h-9 bg-green-100 group-hover:bg-white/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-plus-circle text-sm"></i>
                    </div>
                    <div className="text-left">
                      <p className="font-sub text-sm font-semibold">
                        Add Product
                      </p>
                      <p className="font-sub text-xs opacity-60">
                        Add new item
                      </p>
                    </div>
                    <i className="fas fa-arrow-right ml-auto text-xs"></i>
                  </Link>
                  <Link
                    to="/admin/reports"
                    className="w-full flex items-center gap-3 bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white p-3.5 rounded-xl transition-all group"
                  >
                    <div className="w-9 h-9 bg-amber-100 group-hover:bg-white/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-chart-line text-sm"></i>
                    </div>
                    <div className="text-left">
                      <p className="font-sub text-sm font-semibold">
                        View Reports
                      </p>
                      <p className="font-sub text-xs opacity-60">Analytics</p>
                    </div>
                    <i className="fas fa-arrow-right ml-auto text-xs"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Monthly Revenue */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-main text-lg text-gray-800 mb-4">
                Monthly Revenue
              </h2>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
                <p className="font-sub text-gray-400">
                  Revenue Chart will appear here
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
