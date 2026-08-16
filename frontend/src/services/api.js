import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const api = {
    // Get all products
    getAllProducts: () => axios.get(`${API_URL}/products`),

    // Get product by ID
    getProductById: (id) => axios.get(`${API_URL}/product/${id}`),

    // Search products by keyword
    searchProducts: (keyword) => axios.get(`${API_URL}/viewProduct/${keyword}`),

    // Add new product
    addProduct: (product) => axios.post(`${API_URL}/addproduct`, product, {
        headers: { 'Content-Type': 'application/json' }
    }),

    // Update product
    updateProduct: (id, product) => axios.put(`${API_URL}/updateProduct/${id}`, product, {
        headers: { 'Content-Type': 'application/json' }
    }),

    // Delete product
    deleteProduct: (id) => axios.delete(`${API_URL}/deleteProduct/${id}`)
};