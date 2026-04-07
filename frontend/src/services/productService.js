import API from "./api";

export const productService = {
  // Get all products with filters
  getProducts: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const { data } = await API.get(`/products?${params}`);
    return data;
  },

  // Get single product
  getProductById: async (id) => {
    const { data } = await API.get(`/products/${id}`);
    return data;
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    const { data } = await API.get(`/products/category/${category}`);
    return data;
  },

  // Search products
  searchProducts: async (query) => {
    const { data } = await API.get(`/products/search?q=${query}`);
    return data;
  },

  // Admin: Create product
  createProduct: async (productData) => {
    const formData = new FormData();
    Object.keys(productData).forEach((key) => {
      if (key === "images" && productData.images) {
        Array.from(productData.images).forEach((file) => {
          formData.append("images", file);
        });
      } else {
        formData.append(key, productData[key]);
      }
    });
    const { data } = await API.post("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  // Admin: Update product
  updateProduct: async (id, productData) => {
    const formData = new FormData();
    Object.keys(productData).forEach((key) => {
      if (key === "images" && productData.images) {
        Array.from(productData.images).forEach((file) => {
          formData.append("images", file);
        });
      } else {
        formData.append(key, productData[key]);
      }
    });
    const { data } = await API.put(`/products/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  // Admin: Delete product
  deleteProduct: async (id) => {
    const { data } = await API.delete(`/products/${id}`);
    return data;
  },
};
