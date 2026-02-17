import React, { useState } from 'react';
import { Star, Clock, Heart, MapPin, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { Button, SectionHeading, MenuItemCard } from './Components.jsx';
import { REVIEWS } from './Utils.jsx';

export const HomePage = ({ onNavigate }) => (
  <section className="hero-section animate-fadeIn">
    <div className="hero-bg">
      <img 
        src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1920" 
        alt="Cafe Interior" 
      />
      <div className="hero-overlay"></div>
    </div>

    <div className="container hero-content">
      <div className="badge animate-slideDown">
        <Star size={16} fill="#fbbf24" color="#fbbf24" />
        <span>Voted Best Coffee 2024</span>
      </div>
      
      <h1 className="hero-title animate-slideUp" style={{animationDelay: '0.1s'}}>
        Start Your Day With <br/>
        <span>Perfect Taste</span>
      </h1>
      
      <p className="hero-text animate-slideUp" style={{animationDelay: '0.2s'}}>
        Experience the art of coffee in a space designed for comfort. 
        Ethically sourced beans, roasted to perfection.
      </p>
      
      <div className="hero-buttons animate-slideUp" style={{animationDelay: '0.3s'}}>
        <Button onClick={() => onNavigate('menu')} icon={ArrowRight}>
          Order Now
        </Button>
        <Button variant="ghost" onClick={() => onNavigate('about')}>
          Explore Our Story
        </Button>
      </div>
    </div>
  </section>
);

export const MenuPage = ({ categories, activeCategory, setActiveCategory, items, onAdd }) => (
  <div className="menu-page container animate-fadeIn">
    <SectionHeading title="Our Menu" subtitle="Freshly Prepared" />
    
    <div className="category-tabs">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setActiveCategory(cat.id)}
          className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
        >
          {cat.icon}
          {cat.name}
        </button>
      ))}
    </div>

    <div className="menu-grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={onAdd} />
      ))}
    </div>
  </div>
);

export const AboutPage = () => (
  <div className="about-page container animate-fadeIn">
    <div className="about-grid">
      <div className="animate-slideUp">
        <SectionHeading 
          title="More Than Just Coffee" 
          subtitle="Our Philosophy" 
          centered={false}
        />
        <h3 style={{ fontSize: '1.5rem', color: '#78350f', marginBottom: '1rem' }}>
          A sanctuary for productivity and relaxation.
        </h3>
        <p style={{ color: '#57534e', fontSize: '1.125rem', marginBottom: '2rem' }}>
          We believe that a great cafe is the heartbeat of a community. 
          Whether you're here to finish a project, catch up with an old friend, 
          or simply enjoy a quiet moment with a book, we've designed every corner 
          to enhance your experience.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="feature-box">
            <Clock size={32} color="#d97706" style={{ marginBottom: '0.5rem' }} />
            <h4 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>Extended Hours</h4>
            <p style={{ fontSize: '0.875rem', color: '#78716c' }}>Open 7am - 8pm daily.</p>
          </div>
          <div className="feature-box">
            <Heart size={32} color="#d97706" style={{ marginBottom: '0.5rem' }} />
            <h4 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>Ethically Sourced</h4>
            <p style={{ fontSize: '0.875rem', color: '#78716c' }}>Supporting farmers directly.</p>
          </div>
        </div>
      </div>

      <div className="image-stack animate-slideUp" style={{animationDelay: '0.2s'}}>
        <div className="image-stack-bg"></div>
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
          alt="Cafe Atmosphere" 
          className="image-stack-img"
        />
      </div>
    </div>

    {/* Testimonials */}
    <div className="reviews-section">
      <SectionHeading title="Words From Locals" subtitle="Community" />
      <div className="reviews-grid">
        {REVIEWS.map((review) => (
          <div key={review.id} className="review-card">
            <div style={{ display: 'flex', color: '#f59e0b', marginBottom: '1.5rem' }}>
              {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p style={{ fontStyle: 'italic', color: '#57534e', marginBottom: '1.5rem' }}>"{review.text}"</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e7e5e4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#78716c' }}>
                {review.name[0]}
              </div>
              <div>
                <h5 style={{ fontWeight: 'bold' }}>{review.name}</h5>
                <span style={{ fontSize: '0.75rem', color: '#a8a29e', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{review.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const ContactPage = () => {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  if (formState === 'success') {
    return (
      <div className="success-message container animate-fadeIn">
        <div className="success-box">
          <div style={{ width: '80px', height: '80px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#16a34a' }}>
            <CheckCircle size={40} />
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Message Sent!</h2>
          <p style={{ color: '#78716c', marginBottom: '2rem' }}>Thanks for reaching out. We'll get back to you within 24 hours.</p>
          <Button onClick={() => setFormState('idle')} variant="secondary">Send Another</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page container animate-fadeIn">
      <SectionHeading title="Get in Touch" subtitle="Visit Us" />
      
      <div className="contact-layout">
        <div>
          <div className="info-card">
            <div className="info-row">
              <div className="icon-box"><MapPin size={24} /></div>
              <div>
                <h4 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>Location</h4>
                <p style={{ color: '#57534e' }}>123 Coffee Lane, Brew District<br/>Seattle, WA 98101</p>
              </div>
            </div>
            
            <div className="info-row">
              <div className="icon-box"><Clock size={24} /></div>
              <div>
                <h4 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>Hours</h4>
                <p style={{ color: '#57534e' }}>Mon-Fri: 7am - 8pm<br/>Sat-Sun: 8am - 9pm</p>
              </div>
            </div>

            <div className="info-row">
              <div className="icon-box"><Send size={24} /></div>
              <div>
                <h4 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>Email</h4>
                <p style={{ color: '#57534e' }}>hello@lumierecafe.com</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Send us a message</h3>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input required type="text" className="form-input" placeholder="Jane Doe" />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input required type="email" className="form-input" placeholder="jane@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea required rows="4" className="form-input" placeholder="Tell us what you think..."></textarea>
          </div>
          <Button 
            type="submit" 
            style={{ width: '100%' }}
            disabled={formState === 'submitting'}
          >
            {formState === 'submitting' ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </div>
    </div>
  );
};