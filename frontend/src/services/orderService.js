import API from "./api";

export const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    const formData = new FormData();
    Object.keys(orderData).forEach((key) => {
      if (key === "designFiles" && orderData.designFiles) {
        Array.from(orderData.designFiles).forEach((file) => {
          formData.append("designFiles", file);
        });
      } else if (typeof orderData[key] === "object") {
        formData.append(key, JSON.stringify(orderData[key]));
      } else {
        formData.append(key, orderData[key]);
      }
    });
    const { data } = await API.post("/orders", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  // Get all orders (admin)
  getOrders: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const { data } = await API.get(`/orders?${params}`);
    return data;
  },

  // Get user orders
  getUserOrders: async () => {
    const { data } = await API.get("/orders/my-orders");
    return data;
  },

  // Get order by ID
  getOrderById: async (id) => {
    const { data } = await API.get(`/orders/${id}`);
    return data;
  },

  // Update order status (admin)
  updateOrderStatus: async (id, status) => {
    const { data } = await API.put(`/orders/${id}/status`, { status });
    return data;
  },
};
