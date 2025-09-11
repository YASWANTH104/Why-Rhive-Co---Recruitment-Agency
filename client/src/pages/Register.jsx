import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { doCreateUserWithEmailAndPassword, doSignInWithGoogle } from '../firebase/auth';
import { storeUserRegistration } from '../firebase/firestore';
import { useAuth } from '../context/authContext';
import ScrollAnimation from '../components/ScrollAnimation';

const Register = () => {
  const { userLoggedIn } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState('');
  const [resume, setResume] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const location_router = useLocation();

  useEffect(() => {
    if (userLoggedIn) {
      const from = location_router.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [userLoggedIn, navigate, location_router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      // Create user account
      const userCredential = await doCreateUserWithEmailAndPassword(email, password);
      const user = userCredential.user;
      
      // Store user data in Firestore
      await storeUserRegistration({
        uid: user.uid,
        fullName,
        email,
        phoneNumber,
        location,
        resume,
        linkedin,
        github,
        portfolio
      });
      
      // Redirect to home page
      navigate('/');
    } catch (error) {
      console.error('Registration error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setError('Email already registered. Please use a different email or sign in.');
      } else if (error.code === 'auth/weak-password') {
        setError('Password is too weak. Please use at least 6 characters.');
      } else {
        setError('Registration failed. Please try again.');
      }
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
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1A237E] via-[#009688] to-[#009688]">
      <ScrollAnimation direction="left" delay={0.1}>
        <div className="bg-white/95 backdrop-blur-lg p-12 rounded-3xl shadow-2xl w-full max-w-xl flex flex-col gap-8 border border-[#FF1493]/30 animate-fade-in">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2 py-3 mb-2 rounded-xl font-bold text-[#0A0A0A] text-lg shadow-md border border-[#FF1493]/40 bg-white hover:shadow-lg hover:ring-2 hover:ring-[#FF1493] hover:scale-105 transition-all duration-200 focus:outline-none disabled:opacity-60"
            disabled={loading}
          >
            <svg className="w-6 h-6" viewBox="0 0 48 48"><g><path fill="#4285F4" d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.85-6.85C35.64 2.68 30.18 0 24 0 14.82 0 6.73 5.82 2.69 14.09l7.98 6.2C12.13 13.7 17.57 9.5 24 9.5z"/><path fill="#34A853" d="M46.1 24.55c0-1.64-.15-3.22-.43-4.74H24v9.01h12.44c-.54 2.9-2.18 5.36-4.64 7.01l7.19 5.6C43.98 37.13 46.1 31.3 46.1 24.55z"/><path fill="#FBBC05" d="M10.67 28.29A14.5 14.5 0 019.5 24c0-1.49.26-2.93.72-4.29l-7.98-6.2A23.93 23.93 0 000 24c0 3.77.9 7.34 2.49 10.49l8.18-6.2z"/><path fill="#EA4335" d="M24 48c6.18 0 11.36-2.05 15.14-5.59l-7.19-5.6c-2.01 1.35-4.59 2.16-7.95 2.16-6.43 0-11.87-4.2-13.33-9.8l-8.18 6.2C6.73 42.18 14.82 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></g></svg>
            Continue with Google
          </button>
          <div className="mb-2">
            <h2 className="text-4xl font-extrabold text-[#0A0A0A] mb-2 text-left drop-shadow-sm">Create Account</h2>
            <p className="text-[#0A0A0A] text-left text-lg">Sign up to join<span className='font-semibold text-[#FF1493]'>The Rhive Co</span> platform. Please register to continue</p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="fullName">Full Name *</label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Enter your email address"
                required
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="phoneNumber">Phone Number *</label>
              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Enter your phone number"
                required
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="location">Location *</label>
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Enter your location (City, State/Country)"
                required
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="resume">Resume Link *</label>
              <input
                id="resume"
                type="url"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Paste your Google Drive resume link here"
                required
              />
              <p className="text-xs text-[#0A0A0A]/70 mt-1">Upload your resume to Google Drive and paste the sharing link here</p>
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="linkedin">LinkedIn Profile</label>
              <input
                id="linkedin"
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Your LinkedIn profile URL (optional)"
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="github">GitHub Profile</label>
              <input
                id="github"
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Your GitHub profile URL (optional)"
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="portfolio">Portfolio Website</label>
              <input
                id="portfolio"
                type="url"
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
                className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60"
                placeholder="Your portfolio website URL (optional)"
              />
            </div>
            <div>
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="password">Password *</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60 pr-12"
                  placeholder="Create a password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0A0A0A]/60 hover:text-[#FF1493]"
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
              <label className="block text-[#0A0A0A] mb-1 font-semibold" htmlFor="confirmPassword">Confirm Password *</label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-5 py-3 border border-[#FF1493]/40 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 transition shadow-sm bg-white/80 placeholder-[#0A0A0A]/60 pr-12"
                  placeholder="Confirm your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0A0A0A]/60 hover:text-[#FF1493]"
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
            {error && (
              <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 bg-gradient-to-r from-[#FF1493] to-[#B57EDC] text-white font-bold text-lg rounded-xl hover:from-[#FF1493]/90 hover:to-[#B57EDC]/90 transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FF1493]/20 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <div className="text-center">
            <p className="text-[#0A0A0A]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#FF1493] hover:text-[#FF1493]/80 font-semibold">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default Register; 