import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../services/api';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.getAllProducts();
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!search.trim()) {
            fetchProducts();
            return;
        }
        try {
            const response = await api.searchProducts(search);
            setProducts(response.data);
        } catch (error) {
            console.error('Search error:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800">All Products</h2>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <button
                        onClick={handleSearch}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                        Search
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="h-48 bg-gradient-to-r from-purple-200 to-blue-200 flex items-center justify-center">
                            <span className="text-6xl">📦</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
                            <p className="text-gray-600 text-sm">{product.brand}</p>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-xl font-bold text-green-600">₹{product.price}</span>
                                <span className={`text-sm ${product.available ? 'text-green-500' : 'text-red-500'}`}>
                                    {product.available ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>
                            <Link to={`/product/${product.id}`}>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="mt-3 w-full py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition duration-300"
                                >
                                    View Details
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>

            {products.length === 0 && (
                <p className="text-center text-gray-500 text-xl mt-10">No products found.</p>
            )}
        </div>
    );
};

export default Home;