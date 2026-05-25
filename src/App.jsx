import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Auth from './pages/Auth';
import Account from './pages/Account';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Catalogue from './pages/Catalogue';
import LikedDesigns from './pages/LikedDesigns';
import Cart from './pages/Cart';
import CustomizationView from './pages/CustomizationView';
import ItemDetails from './pages/ItemDetails';
import AboutUs from './pages/AboutUs';
import DesignDetails from './pages/DesignDetails';
import ThemeView from './pages/ThemeView';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/account" element={<Account />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/liked" element={<LikedDesigns />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/customization" element={<CustomizationView />} />
            <Route path="/item/:id" element={<ItemDetails />} />
            <Route path="/design/:id" element={<DesignDetails />} />
            <Route path="/theme/:id" element={<ThemeView />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
