import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { toggleCart } from '../../store/slices/cartSlice';
import { toggleDarkMode, toggleMobileMenu, toggleSearch } from '../../store/slices/uiSlice';
import { useAuth } from '../../hooks/useAuth';
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  Moon,
  Sun,
  Heart,
  LogOut,
} from 'lucide-react';

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  const cartItemsCount = useSelector((state: RootState) => 
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );
  const isDarkMode = useSelector((state: RootState) => state.ui.isDarkMode);
  const isMobileMenuOpen = useSelector((state: RootState) => state.ui.isMobileMenuOpen);

  const categories = [
    'Electronics',
    'Fashion',
    'Home & Garden',
    'Sports',
    'Books',
    'Beauty',
  ];

  return (
    <header className={`sticky top-0 z-50 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} shadow-lg`}>
      {/* Top Bar */}
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} py-2`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
              Free shipping on orders over $99
            </p>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => dispatch(toggleDarkMode())}
                className={`p-1 rounded ${
                  isDarkMode
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                } transition-colors`}
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                    Hello, {user.name}
                  </span>
                  <button
                    onClick={logout}
                    className={`p-1 rounded ${
                      isDarkMode
                        ? 'text-gray-300 hover:text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    } transition-colors`}
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className={`${
                    isDarkMode
                      ? 'text-gray-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  } transition-colors`}
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className={`text-2xl font-bold ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } flex items-center space-x-2`}
          >
            <ShoppingCart className="text-blue-600" />
            <span>ShopHub</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className={`w-full px-4 py-2 pl-10 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  isDarkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
              <Search
                className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-400'
                }`}
                size={20}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search */}
            <button
              onClick={() => dispatch(toggleSearch())}
              className={`md:hidden p-2 rounded-lg ${
                isDarkMode
                  ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              } transition-colors`}
            >
              <Search size={24} />
            </button>

            {/* Wishlist */}
            <button
              className={`p-2 rounded-lg ${
                isDarkMode
                  ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              } transition-colors`}
            >
              <Heart size={24} />
            </button>

            {/* Cart */}
            <button
              onClick={() => dispatch(toggleCart())}
              className={`relative p-2 rounded-lg ${
                isDarkMode
                  ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              } transition-colors`}
            >
              <ShoppingCart size={24} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* User Account */}
            {user ? (
              <Link
                to="/account"
                className={`hidden sm:flex p-2 rounded-lg ${
                  isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                } transition-colors`}
              >
                <User size={24} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => dispatch(toggleMobileMenu())}
              className={`lg:hidden p-2 rounded-lg ${
                isDarkMode
                  ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              } transition-colors`}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Categories Navigation */}
      <div className={`hidden lg:block ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8 py-3">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${category.toLowerCase()}`}
                className={`${
                  isDarkMode
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                } font-medium transition-colors`}
              >
                {category}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} border-t`}>
          <div className="px-4 py-4 space-y-3">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${category.toLowerCase()}`}
                className={`block py-2 ${
                  isDarkMode
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                } font-medium transition-colors`}
                onClick={() => dispatch(toggleMobileMenu())}
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;