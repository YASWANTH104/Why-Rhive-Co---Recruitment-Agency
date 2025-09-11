import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { doSignOut } from '../firebase/auth';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { userLoggedIn } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = async () => {
    setShowLogoutModal(false);
    await doSignOut();
    navigate('/login');
  };

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-900">The Rhive Co</h1>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="/why-rhive-co" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200">
                  Why Rhive Co?
                </a>

                <Link to="/products" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200">
                  Products
                </Link>
                <a href="#solutions" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200">
                  Solutions
                </a>
                <a href="#pricing" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200">
                  Pricing
                </a>
                <a href="#resources" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200">
                  Resources
                </a>
                <Link to="/contact-us" className="text-gray-900 font-medium px-3 py-2 text-sm transition-colors duration-200">
                  Contact us
                </Link>
              </div>
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/demo" className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors duration-200">
                Request demo
              </Link>
              {userLoggedIn ? (
                <button onClick={() => setShowLogoutModal(true)} className="border border-gray-900 text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors duration-200">
                  Logout
                </button>
              ) : (
                <Link to="/login" className="border border-gray-900 text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors duration-200">
                  Login
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden w-full">
            <div className="px-4 pt-2 pb-4 space-y-2 bg-white border-t border-gray-100 w-full">
              <a href="/why-rhive-co" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Why Rhive Co
              </a>
              <Link to="/products" className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Products
              </Link>
              <a href="#solutions" className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Solutions
              </a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Pricing
              </a>
              <a href="#resources" className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Resources
              </a>
              <Link to="/contact-us" className="text-gray-900 font-medium block px-3 py-2 text-base" onClick={() => setIsMenuOpen(false)}>
                Contact us
              </Link>
              <div className="pt-3 pb-2 border-t border-gray-200 space-y-3">
                <Link 
                  to="/demo" 
                  className="bg-gray-900 text-white px-4 py-3 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors duration-200 block text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Request demo
                </Link>
                {userLoggedIn ? (
                  <button 
                    onClick={() => {setShowLogoutModal(true); setIsMenuOpen(false);}} 
                    className="w-full border border-gray-900 text-gray-900 px-4 py-3 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors duration-200"
                  >
                    Logout
                  </button>
                ) : (
                  <Link 
                    to="/login" 
                    className="w-full border border-gray-900 text-gray-900 px-4 py-3 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors duration-200 block text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300">
          <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-fade-in-up border border-gray-200">
            <button
              onClick={() => setShowLogoutModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 focus:outline-none text-2xl"
              aria-label="Close"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-3 text-gray-900 text-center">Confirm Logout</h2>
            <p className="mb-7 text-gray-700 text-center">Are you sure you want to logout?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-5 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition shadow-md"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar; 