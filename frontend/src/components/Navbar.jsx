import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            TrendWear
          </Link>
          <Link
            to="/admin"
            className="text-sm text-gray-500 hover:text-indigo-600 transition font-medium"
          >
            🔒 Admin
          </Link>
        </div>

        <div className="flex gap-6 items-center">
          <Link to="/products" className="hover:text-indigo-600 transition">
            Shop
          </Link>
          <Link to="/cart" className="relative hover:text-indigo-600 transition">
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
