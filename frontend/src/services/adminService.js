import API from "./api";

export const adminService = {
  // Dashboard stats
  getDashboardStats: async () => {
    const { data } = await API.get("/admin/stats");
    return data;
  },

  // Sales report
  getSalesReport: async (startDate, endDate) => {
    const { data } = await API.get(
      `/admin/sales-report?startDate=${startDate}&endDate=${endDate}`,
    );
    return data;
  },

  // Top products
  getTopProducts: async () => {
    const { data } = await API.get("/admin/top-products");
    return data;
  },

  // Get all contacts
  getContacts: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const { data } = await API.get(`/contact?${params}`);
    return data;
  },

  // Mark contact as read
  markContactAsRead: async (id) => {
    const { data } = await API.put(`/contact/${id}/read`);
    return data;
  },

  // Delete contact
  deleteContact: async (id) => {
    const { data } = await API.delete(`/contact/${id}`);
    return data;
  },

  // Get all invoices
  getInvoices: async () => {
    const { data } = await API.get("/invoices");
    return data;
  },

  // Create invoice
  createInvoice: async (invoiceData) => {
    const { data } = await API.post("/invoices", invoiceData);
    return data;
  },

  // Update invoice status
  updateInvoiceStatus: async (id, status) => {
    const { data } = await API.put(`/invoices/${id}/status`, { status });
    return data;
  },

  // Delete invoice
  deleteInvoice: async (id) => {
    const { data } = await API.delete(`/invoices/${id}`);
    return data;
  },

  // Get all estimates
  getEstimates: async () => {
    const { data } = await API.get("/estimates");
    return data;
  },

  // Create estimate
  createEstimate: async (estimateData) => {
    const { data } = await API.post("/estimates", estimateData);
    return data;
  },

  // Update estimate status
  updateEstimateStatus: async (id, status) => {
    const { data } = await API.put(`/estimates/${id}/status`, { status });
    return data;
  },

  // Delete estimate
  deleteEstimate: async (id) => {
    const { data } = await API.delete(`/estimates/${id}`);
    return data;
  },

  // Get all users
  getUsers: async () => {
    const { data } = await API.get("/auth/users");
    return data;
  },
};
