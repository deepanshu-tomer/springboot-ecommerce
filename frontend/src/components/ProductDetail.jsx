import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../services/api';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

   useEffect(() => {
    const fetchProduct = async () => {
        try {
            const response = await api.getProductById(id);
            setProduct(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching product:', error);
            setLoading(false);
        }
    };
    fetchProduct();
}, [id]);

    const fetchProduct = async () => {
        try {
            const response = await api.getProductById(id);
            setProduct(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching product:', error);
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await api.deleteProduct(id);
            navigate('/');
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Failed to delete product.');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-500"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl text-gray-600">Product not found</h2>
                <Link to="/" className="text-purple-500 hover:underline">Go back home</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12">
            <div className="container mx-auto max-w-4xl px-4">
                <Link to="/" className="text-purple-500 hover:underline mb-4 inline-block">
                    ← Back to Products
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-2xl overflow-hidden"
                >
                    <div className="h-64 bg-gradient-to-r from-purple-300 to-blue-300 flex items-center justify-center">
                        <span className="text-8xl">📦</span>
                    </div>

                    <div className="p-8">
                        <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                        <p className="text-gray-500 text-sm">{product.brand}</p>

                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-gray-500 text-sm">Price</p>
                                <p className="text-2xl font-bold text-green-600">₹{product.price}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-gray-500 text-sm">Stock</p>
                                <p className="text-2xl font-bold">{product.stock} units</p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <p className="text-gray-500 text-sm">Status</p>
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {product.available ? '✅ Available' : '❌ Out of Stock'}
                            </span>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <Link to={`/update/${product.id}`} className="flex-1">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition duration-300 shadow-lg"
                                >
                                    ✏️ Update
                                </motion.button>
                            </Link>

                            <button
                                onClick={() => setShowDeleteConfirm(true)}
                                className="flex-1"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-lg hover:from-red-600 hover:to-pink-600 transition duration-300 shadow-lg"
                                >
                                    🗑️ Delete
                                </motion.button>
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
                    >
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Confirm Delete</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete <span className="font-semibold">{product.name}</span>? This action cannot be undone.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="flex-1 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

export default ProductDetail;