import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thermometer, ShoppingBag, User, Search, Menu, Heart } from 'lucide-react';
import './App.css';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  const categories = [
    { title: "STYLE PICK", desc: "YOUR PERSONALIZED STYLE\nBASED ON PREFERENCE\nSTREET & CASUAL MIX" },
    { title: "DAILY LOOK", desc: "NEW PRODUCT UPDATES\nMINIMAL & DAILY MOOD\nSHOP THE LATEST" },
    { title: "BEST RANKING", desc: "MOST LOVED BY USERS\nBY REVIEW & SALES\nWEEKLY HOT ITEMS" },
    { title: "MY WISHLIST", desc: "YOUR FAVORITE ITEMS\nSAVED FOR LATER\nKEEP YOUR STYLE" },
    { title: "COLLECTION", desc: "SEASONAL MOOD BOARD\nESSENTIAL PIECES FOR YOU\nEXPERIENCE THE FLOW" },
    { title: "OUTER WEAR", desc: "STAY WARM WITH STYLE\nSELECTED COATS & JACKETS\nPREMIUM QUALITY" }
  ];

  // 점(Dot) 클릭 시 인덱스 변경 -> Motion이 감지하여 부드럽게 이동
  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="container">
      <header className="top-nav">
        <nav className="nav-wrapper">
          <div className="nav-left">
            <Menu className="icon-btn" size={20} strokeWidth={1.5} />
            <Search className="icon-btn" size={20} strokeWidth={1.5} />
          </div>
          <h1 className="logo">StyleFlow</h1>
          <div className="nav-right">
            <Heart className="icon-btn" size={20} strokeWidth={1.5} />
            <User className="icon-btn" size={20} strokeWidth={1.5} />
            <ShoppingBag className="icon-btn" size={20} strokeWidth={1.5} />
          </div>
        </nav>
        <ul className="nav-menu">
          <li>STYLE PICK</li>
          <li>NEW</li>
          <li>BEST</li>
          <li>SHOP</li>
          <li>COMMUNITY</li>
          <li>ORDER</li>
        </ul>
      </header>

      <main className="main-content">
        <section className="featured-section">
          <div className="main-frame">
            <div className="image-placeholder main-img">
              <div className="indicator">
                <Thermometer size={18} strokeWidth={1} />
              </div>
            </div>
          </div>
        </section>

        {/* Framing Section for Carousel */}
        <section className="product-carousel-wrapper">
          <div className="carousel-container">
            <motion.div 
              className="carousel-track"
              animate={{ x: -(activeIndex * (360 + 40)) }} // 카드너비 + Gap 만큼 이동
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {categories.map((cat, index) => (
                <div 
                  key={index}
                  className={`product-card ${activeIndex === index ? 'active' : ''}`}
                >
                  <div className="card-image-frame">
                    <div className="image-placeholder card-img"></div>
                  </div>
                  <div className="card-info">
                    <h3 style={{ opacity: activeIndex === index ? 1 : 0.3, transition: '0.5s' }}>
                      {cat.title}
                    </h3>
                    <p 
                      className="card-desc"
                      style={{ opacity: activeIndex === index ? 1 : 0.3, transition: '0.5s' }}
                    >
                      {cat.desc.split('\n').map((line, i) => (
                        <React.Fragment key={i}>{line}<br/></React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Pagination: Track 외부에 두어 짤림 방지 */}
          <div className="pagination-wrapper">
            <div className="pagination">
              {categories.map((_, i) => (
                <span 
                  key={i} 
                  className={`dot ${activeIndex === i ? 'active' : ''}`}
                  onClick={() => handleDotClick(i)}
                ></span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
