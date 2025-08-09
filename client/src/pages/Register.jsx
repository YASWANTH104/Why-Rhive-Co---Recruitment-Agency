import React, { useState, useEffect } from 'react';
import ScrollAnimation from '../components/ScrollAnimation';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { doCreateUserWithEmailAndPassword, doSignInWithGoogle } from '../firebase/auth';
import { useAuth } from '../context/authContext';

const Register = () => {
  const { userLoggedIn } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (userLoggedIn) {
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [userLoggedIn, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await doCreateUserWithEmailAndPassword(email, password);
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      await doSignInWithGoogle();
      navigate('/');
    } catch (err) {
      setError(err.message || 'Google sign-up failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 via-blue-100 to-purple-200">
      <ScrollAnimation direction="left" delay={0.1}>
        <div className="bg-white/70 backdrop-blur-lg p-12 rounded-3xl shadow-2xl w-full max-w-xl flex flex-col gap-8 border border-gray-200 animate-fade-in">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2 py-3 mb-2 rounded-xl font-bold text-gray-700 text-lg shadow-md border border-gray-300 bg-white hover:shadow-lg hover:ring-2 hover:ring-blue-400 hover:scale-105 transition-all duration-200 focus:outline-none disabled:opacity-60"
            disabled={loading}
          >
            <svg className="w-6 h-6" viewBox="0 0 48 48"><g><path fill="#4285F4" d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.85-6.85C35.64 2.68 30.18 0 24 0 14.82 0 6.73 5.82 2.69 14.09l7.98 6.2C12.13 13.7 17.57 9.5 24 9.5z"/><path fill="#34A853" d="M46.1 24.55c0-1.64-.15-3.22-.43-4.74H24v9.01h12.44c-.54 2.9-2.18 5.36-4.64 7.01l7.19 5.6C43.98 37.13 46.1 31.3 46.1 24.55z"/><path fill="#FBBC05" d="M10.67 28.29A14.5 14.5 0 019.5 24c0-1.49.26-2.93.72-4.29l-7.98-6.2A23.93 23.93 0 000 24c0 3.77.9 7.34 2.49 10.49l8.18-6.2z"/><path fill="#EA4335" d="M24 48c6.18 0 11.36-2.05 15.14-5.59l-7.19-5.6c-2.01 1.35-4.59 2.16-7.95 2.16-6.43 0-11.87-4.2-13.33-9.8l-8.18 6.2C6.73 42.18 14.82 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></g></svg>
            Continue with Google
          </button>
          <div className="mb-2">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-2 text-left drop-shadow-sm">Create Account</h2>
            <p className="text-gray-600 text-left text-lg">Sign up to join<span className='font-semibold text-blue-700'>The Rhive Co</span> platform. Please register to continue</p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
            <div>
              <label className="block text-gray-700 mb-1 font-semibold" htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition shadow-sm bg-white/80 placeholder-gray-400"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 font-semibold" htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition shadow-sm bg-white/80 placeholder-gray-400"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 font-semibold" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition shadow-sm bg-white/80 placeholder-gray-400 pr-12"
                  placeholder="Create a password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center px-1 text-gray-500 hover:text-blue-700 focus:outline-none bg-transparent"
                  tabIndex={-1}
                  aria-label="Toggle password visibility"
                  style={{ background: 'transparent' }}
                >
                  {showPassword ? (
                    // Filled Eye Icon
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 4.5C7.305 4.5 3.135 7.634 1.5 12c1.635 4.366 5.805 7.5 10.5 7.5s8.865-3.134 10.5-7.5C20.865 7.634 16.695 4.5 12 4.5zm0 12a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7.5a3 3 0 100 6 3 3 0 000-6z"/></svg>
                  ) : (
                    // Filled Eye Off Icon
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M2.808 1.393a1 1 0 0 0-1.415 1.414l2.13 2.13C2.7 6.13 1.5 8.91 1.5 12c1.635 4.366 5.805 7.5 10.5 7.5 2.01 0 3.92-.44 5.6-1.23l2.092 2.092a1 1 0 0 0 1.415-1.414l-18-18zm4.13 5.544l2.13 2.13A4.5 4.5 0 0 0 7.5 12a4.5 4.5 0 0 0 6.933 3.75l2.13 2.13A7.5 7.5 0 0 1 12 19.5c-4.195 0-7.5-3.305-7.5-7.5 0-2.01.44-3.92 1.23-5.6zm3.75 3.75l6.585 6.585A4.5 4.5 0 0 0 12 7.5c-.795 0-1.515.312-2.062.813zm8.502 8.502l-2.13-2.13A4.5 4.5 0 0 0 16.5 12a4.5 4.5 0 0 0-6.933-3.75l-2.13-2.13A7.5 7.5 0 0 1 12 4.5c4.195 0 7.5-3.305-7.5-7.5 0-2.01.44-3.92 1.23-5.6z"/></svg>
                  )}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-1 font-semibold" htmlFor="confirmPassword">Confirm Password</label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition shadow-sm bg-white/80 placeholder-gray-400 pr-12"
                  placeholder="Re-enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center px-1 text-gray-500 hover:text-blue-700 focus:outline-none bg-transparent"
                  tabIndex={-1}
                  aria-label="Toggle confirm password visibility"
                  style={{ background: 'transparent' }}
                >
                  {showConfirmPassword ? (
                    // Filled Eye Icon
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 4.5C7.305 4.5 3.135 7.634 1.5 12c1.635 4.366 5.805 7.5 10.5 7.5s8.865-3.134 10.5-7.5C20.865 7.634 16.695 4.5 12 4.5zm0 12a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7.5a3 3 0 100 6 3 3 0 000-6z"/></svg>
                  ) : (
                    // Filled Eye Off Icon
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M2.808 1.393a1 1 0 0 0-1.415 1.414l2.13 2.13C2.7 6.13 1.5 8.91 1.5 12c1.635 4.366 5.805 7.5 10.5 7.5 2.01 0 3.92-.44 5.6-1.23l2.092 2.092a1 1 0 0 0 1.415-1.414l-18-18zm4.13 5.544l2.13 2.13A4.5 4.5 0 0 0 7.5 12a4.5 4.5 0 0 0 6.933 3.75l2.13 2.13A7.5 7.5 0 0 1 12 19.5c-4.195 0-7.5-3.305-7.5-7.5 0-2.01.44-3.92 1.23-5.6zm3.75 3.75l6.585 6.585A4.5 4.5 0 0 0 12 7.5c-.795 0-1.515.312-2.062.813zm8.502 8.502l-2.13-2.13A4.5 4.5 0 0 0 16.5 12a4.5 4.5 0 0 0-6.933-3.75l-2.13-2.13A7.5 7.5 0 0 1 12 4.5c4.195 0 7.5-3.305-7.5-7.5 0-2.01.44-3.92 1.23-5.6z"/></svg>
                  )}
                </button>
              </div>
            </div>
            {error && <div className="text-red-600 text-sm mt-1 animate-shake">{error}</div>}
            <button
              type="submit"
              className={`w-full py-3 rounded-xl font-bold text-white text-lg shadow-lg transition-all duration-200 ${loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-gradient-to-r from-blue-700 to-purple-500 hover:from-blue-800 hover:to-purple-600 scale-105 hover:shadow-2xl'}`}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                  Creating account...
                </span>
              ) : 'Sign Up'}
            </button>
          </form>
          <div className="text-left text-gray-500 text-base mt-2">
            <span>Already have an account? <Link to="/login" className="text-blue-700 font-semibold hover:underline">Login</Link></span>
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default Register; 