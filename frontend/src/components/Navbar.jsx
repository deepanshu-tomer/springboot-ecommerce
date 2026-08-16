import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <nav className="bg-gradient-to-r from-purple-600 to-blue-500 p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <motion.h1 
                    className="text-2xl font-bold text-white"
                    whileHover={{ scale: 1.05 }}
                >
                    🛒 E-Commerce
                </motion.h1>
                <div className="space-x-6">
                    <Link to="/" className="text-white hover:text-yellow-300 transition duration-300">
                        Home
                    </Link>
                    <Link to="/add" className="text-white hover:text-yellow-300 transition duration-300">
                        Add Product
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;