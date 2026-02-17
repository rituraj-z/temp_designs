import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingBag, Menu as MenuIcon, X, MapPin, Instagram, Facebook, Twitter, Heart, CheckCircle } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS, useLocalStorage } from './Utils.jsx';
import { CartDrawer } from './Components.jsx';
import { HomePage, MenuPage, AboutPage, ContactPage } from './Pages.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeCategory, setActiveCategory] = useState('coffee');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState('idle');

  // useLocalStorage handles array initialization correctly in utils.js
  const [cart, setCart] = useLocalStorage('lumiere_cart', []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    setIsCartOpen(true);
  };

  const removeFromCart = (indexToRemove) => {
    setCart((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleCheckout = () => {
    setCheckoutStatus('success');
    setCart([]);
    setTimeout(() => {
      setCheckoutStatus('idle');
      setIsCartOpen(false);
    }, 3000);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage onNavigate={navigateTo} />;
      case 'menu': return <MenuPage categories={CATEGORIES} activeCategory={activeCategory} setActiveCategory={setActiveCategory} items={filteredItems} onAdd={addToCart} />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage onNavigate={navigateTo} />;
    }
  };

  const navClass = `navbar ${scrolled || currentPage !== 'home' ? 'scrolled' : 'transparent'} ${currentPage !== 'home' ? 'dark' : ''}`;

  return (
    <div>
      {/* NAVIGATION */}
      <nav className={navClass}>
        <div className="container nav-container">
          <div 
            className="nav-logo" 
            onClick={() => navigateTo('home')}
          >
            <div className="nav-logo-icon">
              <Coffee size={24} />
            </div>
            <span>Lumière Cafe</span>
          </div>

          <div className="nav-links">
            {['Home', 'Menu', 'About', 'Contact'].map((link) => (
              <button 
                key={link} 
                onClick={() => navigateTo(link.toLowerCase())}
                className={`nav-link ${currentPage === link.toLowerCase() ? 'active' : ''}`}
              >
                {link}
                <span className="nav-link-underline"></span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="cart-btn"
            >
              <ShoppingBag size={24} />
              {cart.length > 0 && (
                <span className="cart-badge animate-fadeIn">
                  {cart.length}
                </span>
              )}
            </button>
            <button 
              className="mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu animate-slideDown">
            {['Home', 'Menu', 'About', 'Contact'].map((link) => (
              <button 
                key={link} 
                onClick={() => navigateTo(link.toLowerCase())}
                className="mobile-link"
                style={{ 
                  color: currentPage === link.toLowerCase() ? '#78350f' : '#57534e',
                  fontWeight: currentPage === link.toLowerCase() ? 'bold' : 'normal'
                }}
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* PAGE CONTENT */}
      <main>
        {renderPage()}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'white', fontWeight: 'bold', fontSize: '1.5rem', fontFamily: 'serif' }}>
                <Coffee size={32} />
                <span>Lumière</span>
              </div>
              <p>Crafting moments of clarity and connection through exceptional coffee and warm hospitality.</p>
              <div className="social-links">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="social-icon"><Icon size={20} /></a>
                ))}
              </div>
            </div>
            
            <div>
              <h4>Links</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {['About', 'Menu', 'Contact', 'Careers'].map(item => (
                   <li key={item}><button onClick={() => navigateTo(item.toLowerCase() === 'careers' ? 'home' : item.toLowerCase())} style={{ color: '#a8a29e', transition: '0.2s' }}>{item}</button></li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', gap: '0.75rem' }}>
                  <MapPin size={20} color="#d97706" />
                  <span>123 Coffee Lane<br/>Seattle, WA 98101</span>
                </li>
                <li style={{ display: 'flex', gap: '0.75rem' }}>
                  <span style={{ color: '#d97706', fontWeight: 'bold' }}>@</span>
                  <span>hello@lumierecafe.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4>Hours</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>Mon - Fri</span><span style={{ color: 'white' }}>7am - 8pm</span></li>
                <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>Sat - Sun</span><span style={{ color: 'white' }}>8am - 9pm</span></li>
              </ul>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', color: '#57534e' }}>
            <p>&copy; 2024 Lumière Cafe.</p>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span>Made with</span>
              <Heart size={12} fill="#ef4444" color="#ef4444" />
              <span>in React</span>
            </div>
          </div>
        </div>
      </footer>

      {/* CHECKOUT SUCCESS MODAL */}
      {checkoutStatus === 'success' && (
        <div className="modal-backdrop animate-fadeIn">
          <div className="modal-content animate-slideUp">
            <div style={{ width: '80px', height: '80px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#16a34a' }}>
              <CheckCircle size={40} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Order Confirmed!</h3>
            <p style={{ color: '#78716c' }}>Your coffee is being brewed with love.</p>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>
      )}

      {/* CART OVERLAY */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}