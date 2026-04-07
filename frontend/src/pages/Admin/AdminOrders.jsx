import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import {
  FaSearch,
  FaEye,
  FaEdit,
  FaTrashAlt,
  FaFileInvoice,
} from "react-icons/fa";
import AdminSidebar from "../../components/Admin/Sidebar";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";
import toast from "react-hot-toast";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const { data } = await API.get("/orders", { params });
      if (data.success) setOrders(data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const { data } = await API.put(`/orders/${orderId}/status`, {
        status: newStatus,
      });
      if (data.success) {
        toast.success(`Order status updated to ${newStatus}`);
        fetchOrders();
      }
    } catch (error) {
      toast.error("Failed to update order status");
    }
  };

  const deleteOrder = async (orderId) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      const { data } = await API.delete(`/orders/${orderId}`);
      if (data.success) {
        toast.success("Order deleted successfully");
        fetchOrders();
      }
    } catch (error) {
      toast.error("Failed to delete order");
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.user?.firstName || order.guestInfo?.firstName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
  );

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

  const statusOptions = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Orders - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <h1 className="font-main text-xl text-gray-800">All Orders</h1>
            <p className="font-sub text-xs text-gray-400 mt-0.5">
              Manage customer orders
            </p>
          </header>

          <main className="p-6">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 px-6 py-4 border-b border-gray-50">
                <div className="flex flex-wrap gap-2">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                    <input
                      type="text"
                      placeholder="Search orders..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary w-48"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
                  >
                    <option value="">All Status</option>
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <button className="bg-primary text-white font-sub text-xs font-medium px-4 py-2 rounded-xl hover:bg-secondary transition flex items-center gap-1.5">
                  <FaFileInvoice /> New Invoice
                </button>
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
                        Date
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr
                        key={order._id}
                        className="border-b border-gray-50 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 font-semibold text-primary text-sm">
                          {order.orderNumber}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-800 text-sm">
                            {order.user?.firstName ||
                              order.guestInfo?.firstName}{" "}
                            {order.user?.lastName || order.guestInfo?.lastName}
                          </div>
                          <div className="text-xs text-gray-400">
                            {order.user?.email || order.guestInfo?.email}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-500 text-xs">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 font-semibold text-gray-800 text-sm">
                          Rs. {order.total.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              updateOrderStatus(order._id, e.target.value)
                            }
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(order.orderStatus)} border-none cursor-pointer`}
                          >
                            {statusOptions.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setSelectedOrder(order);
                                setShowModal(true);
                              }}
                              className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition"
                              title="View"
                            >
                              <FaEye />
                            </button>
                            <button
                              onClick={() => deleteOrder(order._id)}
                              className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition"
                              title="Delete"
                            >
                              <FaTrashAlt />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Order Detail Modal */}
      {showModal && selectedOrder && (
        <div
          className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white">
              <h3 className="font-main text-lg text-primary">
                Order Details - {selectedOrder.orderNumber}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="font-sub text-gray-500 text-xs">Customer</p>
                <p className="font-sub font-semibold">
                  {selectedOrder.user?.firstName ||
                    selectedOrder.guestInfo?.firstName}{" "}
                  {selectedOrder.user?.lastName ||
                    selectedOrder.guestInfo?.lastName}
                </p>
              </div>
              <div>
                <p className="font-sub text-gray-500 text-xs">Contact</p>
                <p className="font-sub">
                  {selectedOrder.user?.email || selectedOrder.guestInfo?.email}{" "}
                  |{" "}
                  {selectedOrder.user?.phone || selectedOrder.guestInfo?.phone}
                </p>
              </div>
              <div>
                <p className="font-sub text-gray-500 text-xs">
                  Shipping Address
                </p>
                <p className="font-sub">
                  {selectedOrder.shippingAddress?.street},{" "}
                  {selectedOrder.shippingAddress?.city}
                </p>
              </div>
              <div>
                <p className="font-sub text-gray-500 text-xs">Order Items</p>
                <div className="space-y-2 mt-2">
                  {selectedOrder.orderItems?.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-semibold">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-secondary">
                    Rs. {selectedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminOrders;
