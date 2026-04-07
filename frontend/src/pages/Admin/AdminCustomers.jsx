import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FaSearch, FaEye } from "react-icons/fa";
import AdminSidebar from "../../components/Admin/Sidebar";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data } = await API.get("/auth/users");
      if (data.success) setCustomers(data.users);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone?.includes(searchTerm),
  );

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Customers - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <h1 className="font-main text-xl text-gray-800">Customers</h1>
            <p className="font-sub text-xs text-gray-400 mt-0.5">
              Manage customer accounts
            </p>
          </header>

          <main className="p-6">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-50">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary w-64"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Customer
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Email
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Phone
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Joined
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Role
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map((customer) => (
                      <tr
                        key={customer._id}
                        className="border-b border-gray-50 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center font-sub font-bold text-primary text-sm">
                              {customer.firstName?.charAt(0)}
                              {customer.lastName?.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-800 text-sm">
                                {customer.firstName} {customer.lastName}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-sm">
                          {customer.email}
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-sm">
                          {customer.phone}
                        </td>
                        <td className="py-3 px-4 text-gray-500 text-xs">
                          {new Date(customer.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${customer.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-green-100 text-green-800"}`}
                          >
                            {customer.role}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition"
                            title="View Orders"
                          >
                            <FaEye />
                          </button>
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
    </>
  );
};

export default AdminCustomers;
