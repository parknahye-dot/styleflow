import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-left">
            <Menu className="icon-btn" size={24} />
            <Search className="icon-btn" size={24} />
          </div>
          
          <h1 className="logo">StyleFlow</h1>
          
          <div className="nav-right">
            <User className="icon-btn" size={24} />
            <ShoppingBag className="icon-btn" size={24} />
          </div>
        </div>
        
        <ul className="nav-links">
          <li><a href="#">NEW</a></li>
          <li><a href="#">BEST</a></li>
          <li><a href="#">CLOTHING</a></li>
          <li><a href="#">ACCESSORIES</a></li>
          <li><a href="#">COLLECTION</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <main>
        <section className="hero">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="hero-image-container">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Main Fashion" 
                className="hero-image"
              />
              <div className="hero-overlay">
                <span className="style-tag">MINIMALIST</span>
                <h2 className="hero-title">ESSENTIAL PIECES</h2>
                <p className="hero-subtitle">Designed for your timeless style</p>
                <button className="cta-button">EXPLORE NOW</button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Categories / Highlights */}
        <section className="highlights">
          <div className="highlight-grid">
            <div className="highlight-item">
              <img src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Oatmeal" />
              <h3>OATMEAL</h3>
              <p>Soft textures for everyday</p>
            </div>
            <div className="highlight-item">
              <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Grey" />
              <h3>GREY</h3>
              <p>Modern monotone aesthetics</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 StyleFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
