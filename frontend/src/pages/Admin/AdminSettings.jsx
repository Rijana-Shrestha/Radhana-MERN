import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import AdminSidebar from "../../components/Admin/Sidebar";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const AdminSettings = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await updateProfile({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: formData.phone,
    });
    setLoading(false);
    if (success) {
      toast.success("Profile updated successfully");
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (formData.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    const success = await updateProfile({ password: formData.newPassword });
    setLoading(false);
    if (success) {
      toast.success("Password updated successfully");
      setFormData({
        ...formData,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Settings - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <h1 className="font-main text-xl text-gray-800">Settings</h1>
            <p className="font-sub text-xs text-gray-400 mt-0.5">
              Manage your account settings
            </p>
          </header>

          <main className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Profile Settings */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-main text-lg text-primary mb-5 flex items-center gap-2">
                  <i className="fas fa-user text-sm"></i> Profile Information
                </h3>
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div>
                    <label className="admin-label">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      disabled
                      className="admin-input bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="admin-input"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-secondary text-white font-sub font-semibold py-3 rounded-xl transition"
                  >
                    {loading ? (
                      <i className="fas fa-spinner fa-spin"></i>
                    ) : (
                      "Save Changes"
                    )}
                  </button>
                </form>
              </div>

              {/* Password Settings */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-main text-lg text-primary mb-5 flex items-center gap-2">
                  <i className="fas fa-key text-sm"></i> Change Password
                </h3>
                <form onSubmit={handlePasswordUpdate} className="space-y-4">
                  <div>
                    <label className="admin-label">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="admin-input"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gray-800 hover:bg-gray-900 text-white font-sub font-semibold py-3 rounded-xl transition"
                  >
                    {loading ? (
                      <i className="fas fa-spinner fa-spin"></i>
                    ) : (
                      "Update Password"
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Business Settings */}
            <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-main text-lg text-primary mb-5 flex items-center gap-2">
                <i className="fas fa-building text-sm"></i> Business Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="admin-label">Business Name</label>
                  <input
                    type="text"
                    defaultValue="Radhana Art"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Tagline</label>
                  <input
                    type="text"
                    defaultValue="Premium Laser Engraving Services"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Phone</label>
                  <input
                    type="text"
                    defaultValue="+977 9823939106"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Email</label>
                  <input
                    type="email"
                    defaultValue="radhanaart@gmail.com"
                    className="admin-input"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="admin-label">Address</label>
                  <input
                    type="text"
                    defaultValue="Sitapaila, Kathmandu, Nepal"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">PAN Number</label>
                  <input
                    type="text"
                    placeholder="Your PAN number"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">VAT Rate (%)</label>
                  <input
                    type="number"
                    defaultValue="13"
                    className="admin-input"
                  />
                </div>
              </div>
              <button className="mt-4 bg-primary hover:bg-secondary text-white font-sub font-semibold px-6 py-3 rounded-xl transition">
                Save Business Settings
              </button>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminSettings;
