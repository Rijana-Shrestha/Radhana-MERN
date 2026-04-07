import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import AdminSidebar from "../../components/Admin/Sidebar";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";

const AdminReports = () => {
  const [report, setReport] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [salesRes, productsRes] = await Promise.all([
        API.get("/admin/sales-report"),
        API.get("/admin/top-products"),
      ]);
      if (salesRes.data.success) setReport(salesRes.data.report);
      if (productsRes.data.success)
        setTopProducts(productsRes.data.topProducts);
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Reports - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <h1 className="font-main text-xl text-gray-800">
              Reports & Analytics
            </h1>
            <p className="font-sub text-xs text-gray-400 mt-0.5">
              View sales and performance metrics
            </p>
          </header>

          <main className="p-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
              <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
                <i className="fas fa-calendar-month text-primary text-3xl mb-3 block"></i>
                <p className="font-sub text-gray-400 text-xs mb-1">
                  Total Revenue
                </p>
                <p className="font-main text-2xl font-bold text-gray-800">
                  Rs. {report?.totalRevenue?.toLocaleString() || 0}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
                <i className="fas fa-box text-secondary text-3xl mb-3 block"></i>
                <p className="font-sub text-gray-400 text-xs mb-1">
                  Total Orders
                </p>
                <p className="font-main text-2xl font-bold text-gray-800">
                  {report?.totalOrders || 0}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
                <i className="fas fa-chart-line text-green-500 text-3xl mb-3 block"></i>
                <p className="font-sub text-gray-400 text-xs mb-1">
                  Avg Order Value
                </p>
                <p className="font-main text-2xl font-bold text-gray-800">
                  Rs. {report?.averageOrderValue?.toLocaleString() || 0}
                </p>
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-5">
              <h3 className="font-main text-lg text-gray-700 mb-5">
                Top Products by Orders
              </h3>
              <div className="space-y-4">
                {topProducts.map((product, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <span className="font-sub text-sm text-gray-600 w-48 flex-shrink-0">
                      {product.name}
                    </span>
                    <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-primary h-3 rounded-full"
                        style={{
                          width: `${Math.min(100, (product.quantity / (topProducts[0]?.quantity || 1)) * 100)}%`,
                        }}
                      ></div>
                    </div>
                    <span className="font-sub text-sm font-bold text-gray-700 w-20 text-right">
                      {product.quantity} sold
                    </span>
                    <span className="font-sub text-xs text-gray-400 w-28 text-right">
                      Rs. {product.revenue.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Breakdown */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50">
                <h3 className="font-main text-lg text-gray-700">
                  Monthly Revenue Breakdown
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Month
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Orders
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">
                        Revenue
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(report?.monthlyBreakdown || {}).map(
                      ([month, data]) => (
                        <tr key={month} className="border-b border-gray-50">
                          <td className="py-3 px-4 font-medium">{month}</td>
                          <td className="py-3 px-4">{data.orders}</td>
                          <td className="py-3 px-4 font-semibold">
                            Rs. {data.revenue.toLocaleString()}
                          </td>
                        </tr>
                      ),
                    )}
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

export default AdminReports;
