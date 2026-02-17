import React, { useState, useEffect } from 'react';
import { Menu, X, User, PhoneCall } from 'lucide-react';
import { Toast, BookingModal, SearchBar } from './Components.jsx';
import { Hero, DoctorSection, Footer } from './Pages.jsx';
import { DOCTORS } from './Utils.jsx';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [filter, setFilter] = useState('all');
  const [toast, setToast] = useState(null);
  const [list, setList] = useState(DOCTORS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setList(filter === 'all' ? DOCTORS : DOCTORS.filter(s => s.specialty === filter));
  }, [filter]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div>
      <nav className={`nav-bar ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="container">
          <div className="nav-content">
            <h1 className="brand">Lumina<span>Health</span></h1>
            <div className="nav-links">
              <a href="#" className="nav-item">Home</a>
              <a href="#" className="nav-item">Specialties</a>
              <a href="#" className="nav-item">About</a>
              <div className="nav-divider"></div>
              <button className="nav-btn-outline">
                <PhoneCall size={18} />
                Call Us
              </button>
              <button className="nav-btn-primary">
                <User size={18} />
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>

      <Hero onScroll={() => window.scrollTo({ top: 1200, behavior: 'smooth' })} />
      
      <SearchBar onSearch={(name, specialty) => {
        const filtered = DOCTORS.filter(d => 
          (name === '' || d.name.toLowerCase().includes(name.toLowerCase())) &&
          (specialty === '' || d.specialty.toLowerCase().includes(specialty.toLowerCase()))
        );
        setList(filtered);
        setFilter('all');
      }} />

      <DoctorSection 
        doctors={list} 
        onBook={(doc) => setSelectedDoc(doc)} 
        activeFilter={filter}
        setActiveFilter={setFilter}
      />

      <div className="emergency-banner">
        <div className="container banner-content">
          <h3>🚨 Medical Emergency?</h3>
          <p>Our emergency team is available 24/7</p>
          <div className="hotline">📞 1-800-EMERGENCY</div>
        </div>
      </div>

      <Footer />

      {selectedDoc && (
        <BookingModal 
          doctor={selectedDoc} 
          onClose={() => setSelectedDoc(null)}
          onSuccess={() => {
            setSelectedDoc(null);
            notify('✅ Appointment booked successfully!');
          }}
        />
      )}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
