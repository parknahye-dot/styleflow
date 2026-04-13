import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer } from 'lucide-react';
import './App.css';

function App() {
  const categories = [
    { title: "OATMEAL", desc: "NICE BASIC COLOR\nMORE SOFT TEXTURE\nWITH CARGO PANTS" },
    { title: "GREY", desc: "MONOTONE CLASSIC MOOD\nSIMPLE AND BASIC REAL DAILY LOOK\nSOFT GREY TONE" },
    { title: "DARK NAVY", desc: "LUV OUR DARK COLOR HOOD\nWITH EASY PANTS\nNAVY SILHOUETTE" },
    { title: "BLACK", desc: "SIMPLE IS BEST\nWINTER DAILY LOOK\nLUV OUR MOOD OF BLACK" }
  ];

  return (
    <div className="container">
      {/* Top Navigation Bar */}
      <header className="top-nav">
        <nav>
          <ul className="nav-menu">
            <li>BEST 50</li>
            <li>NEW</li>
            <li>TOP</li>
            <li>SHIRT</li>
            <li>KNIT</li>
            <li>BOTTOM</li>
            <li>OUTER</li>
            <li>OPS/SK</li>
            <li>ACC</li>
            <li>하우스브랜드</li>
            <li>오늘출발 🍓</li>
            <li>라스트찬스</li>
            <li>COMMUNITY</li>
          </ul>
        </nav>
      </header>

      <main className="main-content">
        {/* Left Side: Featured Image Section */}
        <section className="featured-section">
          <div className="image-frame main-frame">
            {/* Placeholder for left image */}
            <div className="image-placeholder main-img">
              <div className="indicator">
                <Thermometer size={18} strokeWidth={1} />
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Horizontal Product Scroll */}
        <section className="product-scroll horizontal-scroll">
          <div className="scroll-inner">
            {categories.map((cat, index) => (
              <motion.div 
                key={index}
                className="product-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="card-image-frame">
                  <div className="image-placeholder card-img"></div>
                </div>
                <div className="card-info">
                  <h3>{cat.title}</h3>
                  <p className="card-desc">
                    {cat.desc.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}<br/>
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Pagination Indicators */}
          <div className="pagination">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={`dot ${i === 0 ? 'active' : ''}`}></span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
