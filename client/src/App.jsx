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
import Admin from './pages/Admin';
import Products from './pages/Products';
import PostJob from './PostJob';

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
        <Route path="/admin" element={<Admin />} />
        <Route path='/products' element={<Products />} />
        <Route path="/post-job" element={<PostJob/>}/>
      </Routes>
    </div>
  );
}

export default App;
