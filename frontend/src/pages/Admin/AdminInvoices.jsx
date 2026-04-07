import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FaPlus, FaPrint, FaTrashAlt, FaEye } from "react-icons/fa";
import AdminSidebar from "../../components/Admin/Sidebar";
import InvoiceForm from "../../components/Admin/InvoiceForm";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";
import toast from "react-hot-toast";

const AdminInvoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/invoices");
      if (data.success) setInvoices(data.invoices);
    } catch (error) {
      console.error("Error fetching invoices:", error);
      toast.error("Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  };

  const deleteInvoice = async (invoiceId) => {
    if (!confirm("Are you sure you want to delete this invoice?")) return;
    try {
      const { data } = await API.delete(`/invoices/${invoiceId}`);
      if (data.success) {
        toast.success("Invoice deleted");
        fetchInvoices();
      }
    } catch (error) {
      toast.error("Failed to delete invoice");
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      Paid: "bg-green-100 text-green-800",
      Unpaid: "bg-yellow-100 text-yellow-800",
      Overdue: "bg-red-100 text-red-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Invoices - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-main text-xl text-gray-800">
                  Tax Invoices
                </h1>
                <p className="font-sub text-xs text-gray-400 mt-0.5">
                  Create and manage VAT invoices
                </p>
              </div>
              <button
                onClick={() => {
                  setShowForm(true);
                  setSelectedInvoice(null);
                }}
                className="bg-primary hover:bg-secondary text-white font-sub text-sm font-medium px-5 py-2.5 rounded-xl transition flex items-center gap-2"
              >
                <FaPlus /> New Invoice
              </button>
            </div>
          </header>

          <main className="p-6">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Invoice #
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
                    {invoices.map((invoice) => (
                      <tr
                        key={invoice._id}
                        className="border-b border-gray-50 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 font-semibold text-primary text-sm">
                          {invoice.invoiceNumber}
                        </td>
                        <td className="py-3 px-4 text-gray-700 text-sm">
                          {invoice.customerName}
                        </td>
                        <td className="py-3 px-4 text-gray-500 text-xs">
                          {new Date(invoice.invoiceDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 font-semibold text-gray-800 text-sm">
                          Rs. {invoice.total.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(invoice.status)}`}
                          >
                            {invoice.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setSelectedInvoice(invoice);
                                setShowPreview(true);
                              }}
                              className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition"
                              title="Preview"
                            >
                              <FaEye />
                            </button>
                            <button
                              onClick={() => window.print()}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Print"
                            >
                              <FaPrint />
                            </button>
                            <button
                              onClick={() => deleteInvoice(invoice._id)}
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

      {showForm && (
        <InvoiceForm
          onClose={() => setShowForm(false)}
          onSave={() => {
            fetchInvoices();
            setShowForm(false);
          }}
        />
      )}

      {showPreview && selectedInvoice && (
        <div
          className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Invoice Preview Content - Same as original design */}
            <div className="p-8">
              <h2 className="text-center text-xl font-bold">Invoice Preview</h2>
              <pre className="mt-4 p-4 bg-gray-50 rounded-lg overflow-x-auto">
                {JSON.stringify(selectedInvoice, null, 2)}
              </pre>
            </div>
            <div className="border-t p-4 flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="bg-primary text-white px-6 py-2 rounded-lg"
              >
                Print
              </button>
              <button
                onClick={() => setShowPreview(false)}
                className="border px-6 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminInvoices;
