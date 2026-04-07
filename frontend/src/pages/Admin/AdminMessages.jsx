import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import {
  FaSearch,
  FaEye,
  FaTrashAlt,
  FaEnvelope,
  FaCheck,
} from "react-icons/fa";
import AdminSidebar from "../../components/Admin/Sidebar";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";
import toast from "react-hot-toast";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, [statusFilter]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const { data } = await API.get("/contact", { params });
      if (data.success) setMessages(data.contacts);
    } catch (error) {
      console.error("Error fetching messages:", error);
      toast.error("Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (messageId) => {
    try {
      const { data } = await API.put(`/contact/${messageId}/read`);
      if (data.success) {
        toast.success("Message marked as read");
        fetchMessages();
      }
    } catch (error) {
      toast.error("Failed to mark as read");
    }
  };

  const deleteMessage = async (messageId) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    try {
      const { data } = await API.delete(`/contact/${messageId}`);
      if (data.success) {
        toast.success("Message deleted");
        fetchMessages();
      }
    } catch (error) {
      toast.error("Failed to delete message");
    }
  };

  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getStatusBadge = (status) => {
    return status === "unread"
      ? "bg-red-100 text-red-800"
      : "bg-green-100 text-green-800";
  };

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Messages - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <h1 className="font-main text-xl text-gray-800">
              Contact Messages
            </h1>
            <p className="font-sub text-xs text-gray-400 mt-0.5">
              View and manage customer inquiries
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
                      placeholder="Search messages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary w-64"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
                  >
                    <option value="">All Status</option>
                    <option value="unread">Unread</option>
                    <option value="read">Read</option>
                  </select>
                </div>
                <div className="text-sm text-gray-500">
                  Total: {messages.length} messages
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {filteredMessages.map((message) => (
                  <div
                    key={message._id}
                    className="p-4 hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => {
                      setSelectedMessage(message);
                      setShowModal(true);
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusBadge(message.status)}`}
                          >
                            {message.status}
                          </span>
                          <span className="text-xs text-gray-400">
                            {new Date(message.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="font-sub font-semibold text-gray-800">
                          {message.subject}
                        </h3>
                        <p className="font-sub text-sm text-gray-600 mt-1">
                          {message.name} • {message.phone}{" "}
                          {message.email && `• ${message.email}`}
                        </p>
                        <p className="font-sub text-gray-500 text-sm mt-2 line-clamp-2">
                          {message.message}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        {message.status === "unread" && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(message._id);
                            }}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                            title="Mark as read"
                          >
                            <FaCheck />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteMessage(message._id);
                          }}
                          className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <FaTrashAlt />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Message Detail Modal */}
      {showModal && selectedMessage && (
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
                Message Details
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
                <p className="font-sub text-gray-500 text-xs">From</p>
                <p className="font-sub font-semibold">{selectedMessage.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-sub text-gray-500 text-xs">Phone</p>
                  <p className="font-sub">{selectedMessage.phone}</p>
                </div>
                <div>
                  <p className="font-sub text-gray-500 text-xs">Email</p>
                  <p className="font-sub">
                    {selectedMessage.email || "Not provided"}
                  </p>
                </div>
              </div>
              <div>
                <p className="font-sub text-gray-500 text-xs">Subject</p>
                <p className="font-sub font-semibold">
                  {selectedMessage.subject}
                </p>
              </div>
              <div>
                <p className="font-sub text-gray-500 text-xs">Message</p>
                <p className="font-sub text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {selectedMessage.message}
                </p>
              </div>
              {selectedMessage.attachment && (
                <div>
                  <p className="font-sub text-gray-500 text-xs">Attachment</p>
                  <a
                    href={selectedMessage.attachment.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    View Attachment
                  </a>
                </div>
              )}
              <div className="pt-4 border-t">
                <a
                  href={`https://wa.me/${selectedMessage.phone.replace(/[^0-9]/g, "")}?text=Hi ${selectedMessage.name}, thank you for contacting Radhana Art. We received your message regarding "${selectedMessage.subject}". How can we help you?`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-sub font-semibold py-3 rounded-xl transition"
                >
                  <i className="fab fa-whatsapp"></i> Reply on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminMessages;
