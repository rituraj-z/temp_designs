import React, { useState, useEffect } from 'react';
import { 
  Menu, X, MapPin, Phone, Mail, Instagram, Facebook, ArrowRight 
} from 'lucide-react';
import { Toast, Button, SearchBar, BookingDrawer } from './Components.jsx';
import { HeroSection, RoomsGrid, ExperienceSection } from './Pages.jsx';
import { INITIAL_ROOMS } from './Utils.jsx';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [isSearching, setIsSearching] = useState(false);
  const [isFiltered, setIsFiltered] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNotification = (message) => {
    setToast({ message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSearch = (criteria) => {
    setIsSearching(true);
    setTimeout(() => {
      const filtered = INITIAL_ROOMS.filter(room => room.guests >= criteria.guests);
      setRooms(filtered);
      setIsSearching(false);
      setIsFiltered(true);
      showNotification(`Found ${filtered.length} rooms for ${criteria.guests} guests`);
      document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });
    }, 1000);
  };

  const handleLinkClick = (e, name) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    showNotification(`Navigating to ${name}...`);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements[0].value;
    if (email) {
      showNotification(`Subscribed successfully with ${email}!`);
      e.target.reset();
    }
  };

  const navLinks = ['Rooms', 'Dining', 'Spa', 'Events'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {toast && (
        <Toast message={toast.message} onClose={() => setToast(null)} />
      )}

      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div 
            className="nav-logo"
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            V & S
          </div>
          
          <div className="nav-links">
            {navLinks.map(link => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                onClick={(e) => link === 'Rooms' ? null : handleLinkClick(e, link)}
                className="nav-link"
              >
                {link}
              </a>
            ))}
            <Button 
              variant={isScrolled ? "primary" : "ghost"} 
              style={{ fontSize: '0.875rem', padding: '0.5rem 1.25rem' }}
              onClick={() => {
                document.getElementById('rooms').scrollIntoView({behavior: 'smooth'});
                showNotification("Select a room to begin booking");
              }}
            >
              Book Now
            </Button>
          </div>

          <button 
            style={{ display: 'block', color: 'inherit' }} 
            className="md:hidden" // We'll handle MD logic in CSS or inline style for simplicity since we stripped Tailwind
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {/* Note: In plain CSS, we need a media query to hide this on desktop. 
                I added .nav-links { display: none } on mobile in index.css */}
             <div style={{ display: 'flex', alignItems: 'center' }}>
              {mobileMenuOpen ? <X /> : <Menu />}
             </div>
          </button>
        </div>
        
        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="mobile-menu-overlay animate-fadeIn">
             {navLinks.map(link => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className="mobile-nav-link"
                onClick={(e) => {
                  if (link === 'Rooms') {
                    setMobileMenuOpen(false);
                    document.getElementById('rooms').scrollIntoView({behavior: 'smooth'});
                  } else {
                    handleLinkClick(e, link);
                  }
                }}
              >
                {link}
              </a>
            ))}
            <Button variant="primary" onClick={() => {
               setMobileMenuOpen(false);
               document.getElementById('rooms').scrollIntoView({behavior: 'smooth'});
            }}>Book Your Stay</Button>
          </div>
        )}
      </nav>

      <main style={{ flexGrow: 1 }}>
        <HeroSection onExplore={() => document.getElementById('rooms').scrollIntoView({behavior: 'smooth'})} />
        
        <SearchBar onSearch={handleSearch} isSearching={isSearching} />
        
        <RoomsGrid rooms={rooms} onBook={setSelectedRoom} isFiltered={isFiltered} />

        <ExperienceSection onDownload={() => showNotification("Downloading Brochure...")} />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <span className="footer-brand">Velvet & Stone</span>
              <p style={{ marginBottom: '1.5rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
                A sanctuary of calm in the chaos of the metropolis. Designed for the discerning traveler.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Instagram size={20} style={{ cursor: 'pointer' }} onClick={() => showNotification("Opening Instagram...")} />
                <Facebook size={20} style={{ cursor: 'pointer' }} onClick={() => showNotification("Opening Facebook...")} />
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Contact</h4>
              <ul className="footer-list">
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} onClick={() => showNotification("Opening Maps...")}>
                  <MapPin size={16} /> 
                  <span>123 Obsidian Blvd, NY</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} onClick={() => showNotification("Calling Hotel...")}>
                  <Phone size={16} /> 
                  <span>+1 (555) 123-4567</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} onClick={() => showNotification("Opening Mail Client...")}>
                  <Mail size={16} /> 
                  <span>concierge@vnshotel.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Links</h4>
              <ul className="footer-list">
                {['Privacy Policy', 'Terms of Service', 'Careers', 'Press'].map(item => (
                  <li 
                    key={item} 
                    onClick={() => showNotification(`Viewing ${item}...`)}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
               <h4 className="footer-heading">Newsletter</h4>
               <p style={{ fontSize: '0.75rem', marginBottom: '1rem' }}>Subscribe for exclusive offers and seasonal updates.</p>
               <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                 <input 
                   type="email" 
                   required
                   placeholder="Your email" 
                   className="newsletter-input"
                 />
                 <button type="submit" className="newsletter-btn">
                   <ArrowRight size={16} />
                 </button>
               </form>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2024 Velvet & Stone Hospitality Group.</span>
            <span style={{ color: 'var(--slate-500)' }}>Designed with precision.</span>
          </div>
        </div>
      </footer>

      <BookingDrawer 
        isOpen={!!selectedRoom} 
        onClose={() => setSelectedRoom(null)} 
        room={selectedRoom} 
      />
    </div>
  );
}