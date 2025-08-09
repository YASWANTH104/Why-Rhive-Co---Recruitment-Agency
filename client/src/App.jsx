import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import {Routes, Route} from 'react-router-dom';
import ContactUs from './pages/ContactUs';
import WhyRhiveCo from './pages/WhyRhiveCo';
import Demo from './pages/Demo';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/why-rhive-co" element={<WhyRhiveCo />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
