import React, { useState } from 'react';
import { Star, ShieldCheck, PhoneCall, Clock, MapPin, Search } from 'lucide-react';
import { Button, SectionHeader } from './Components.jsx';
import { DEPARTMENTS, formatCurrency } from './Utils.jsx';

export const Hero = ({ onScroll }) => (
  <div className="hero">
    <div className="hero-grid">
      <div className="hero-text-content animate-fadeIn">
        <div className="trust-badge">
          <ShieldCheck size={16} />
          Trusted by 50,000+ patients
        </div>
        <h1>
          Advancing Health, <span className="text-primary">Restoring Life.</span>
        </h1>
        <p>
          Expert medical care with compassion. Lumina Health combines world-class technology with specialized doctors to provide personalized treatment for you and your family.
        </p>
        <div className="hero-cta">
          <Button onClick={onScroll}>Find a Doctor</Button>
          <Button variant="outline" onClick={() => window.scrollTo({top: 2000, behavior: 'smooth'})}>Our Services</Button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>250+</strong>
            <span>Specialists</span>
          </div>
          <div className="stat">
            <strong>15+</strong>
            <span>Centers</span>
          </div>
          <div className="stat">
            <strong>24/7</strong>
            <span>Emergency</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="blob animate-float"></div>
        <img 
          src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=800" 
          alt="Doctor" 
          className="hero-img animate-fadeIn"
        />
        <div className="floating-card animate-slideUp">
          <Clock size={40} style={{ color: 'var(--primary)' }} />
          <div>
            <h6>Quick Wait Times</h6>
            <p>Avg. 12 mins</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const DoctorSection = ({ doctors, onBook, activeFilter, setActiveFilter }) => {
  return (
    <div className="doctors-section">
      <div className="container">
        <SectionHeader badge="Our Experts" title="Meet Our Specialists" center />

        <div className="filter-tabs">
          {DEPARTMENTS.map(dept => (
            <button
              key={dept.id}
              className={`filter-tab ${activeFilter === dept.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(dept.id)}
            >
              {dept.id !== 'all' && dept.icon}
              {dept.label}
            </button>
          ))}
        </div>

        {doctors.length > 0 ? (
          <div className="doctor-grid">
            {doctors.map((doc, idx) => (
              <div key={doc.id} className="doc-card" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="doc-image">
                  <img src={doc.image} alt={doc.name} />
                  <div className="doc-tag">{doc.experience} Exp</div>
                </div>
                <div className="doc-info">
                  <div className="doc-header">
                    <div>
                      <h3>{doc.name}</h3>
                      <div className="doc-dept">{doc.specialty.toUpperCase()}</div>
                    </div>
                    <div className="doc-rating">
                      <Star size={16} fill="gold" stroke="gold" />
                      {doc.rating}
                    </div>
                  </div>
                  <p className="doc-desc">{doc.description}</p>
                  <div className="doc-footer">
                    <div className="doc-price">
                      <span>Cons. Fee</span>
                      <strong>{formatCurrency(doc.fee)}</strong>
                    </div>
                    <Button size="sm" onClick={() => onBook(doc)}>Book</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <Search size={60} style={{ color: 'var(--slate-400)', marginBottom: '1rem' }} />
            <h3>No doctors found</h3>
            <p style={{ color: 'var(--slate-600)' }}>Try searching for a different name or specialty.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export const Footer = () => (
  <footer className="main-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2 className="brand">Lumina<span>Health</span></h2>
          <p>Expert medical care with compassion. Lumina Health combines world-class technology with specialized doctors.</p>
        </div>
        <div className="footer-links">
          <h6>Quick Links</h6>
          <ul>
            <li>About Us</li>
            <li>Departments</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer-links">
          <h6>Contact</h6>
          <ul className="contact-list">
            <li><PhoneCall size={16} /> +1 (555) 123-4567</li>
            <li><MapPin size={16} /> 123 Health St, Medical City</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Lumina Health. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
