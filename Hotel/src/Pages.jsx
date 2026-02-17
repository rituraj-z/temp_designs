import React, { useState } from 'react';
import { Star, ChevronRight, Users, Search } from 'lucide-react';
import { Button, SectionHeading } from './Components.jsx';
import { ROOM_CATEGORIES, AMENITIES, formatPrice } from './Utils.jsx';

export const HeroSection = ({ onExplore }) => (
  <section className="hero">
    {/* Background Image */}
    <div className="hero-bg">
      <img 
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000" 
        alt="Luxury Hotel" 
      />
      <div className="hero-overlay"></div>
    </div>

    <div className="hero-content">
      <div className="animate-slideDown" style={{ animationDelay: '0.2s' }}>
        <div className="hero-stars">
          {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" stroke="none" style={{ margin: '0 0.25rem' }} />)}
        </div>
      </div>
      
      <h1 className="hero-title animate-slideUp" style={{ animationDelay: '0.4s' }}>
        Velvet & Stone
      </h1>
      
      <p className="hero-text animate-slideUp" style={{ animationDelay: '0.6s' }}>
        Redefining luxury in the heart of the city. 
        Where modern elegance meets timeless comfort.
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' ,animationDelay: '0.8s'}} className="animate-slideUp">
        <Button variant="gold" onClick={onExplore} icon={ChevronRight}>
          View Rooms
        </Button>
        <Button variant="ghost" onClick={() => document.getElementById('experience').scrollIntoView({behavior: 'smooth'})}>
          Our Story
        </Button>
      </div>
    </div>
  </section>
);

export const RoomsGrid = ({ rooms, onBook, isFiltered }) => {
  const [filter, setFilter] = useState('all');

  const filteredRooms = rooms.filter(r => filter === 'all' || r.category === filter);

  return (
    <div id="rooms" className="rooms-section">
      <div className="container">
        <SectionHeading title="Accommodations" subtitle="Your Private Sanctuary" />
        
        {/* Category Filters */}
        <div className="filter-buttons animate-fadeIn">
          {ROOM_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Info */}
        {isFiltered && (
          <div style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--slate-500)' }} className="animate-fadeIn">
            Found {filteredRooms.length} rooms matching your criteria
          </div>
        )}

        {/* Grid */}
        {filteredRooms.length > 0 ? (
          <div className="rooms-grid">
            {filteredRooms.map((room, idx) => (
              <div 
                key={room.id} 
                className="room-card animate-slideUp"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="room-image-wrapper">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="room-image"
                  />
                  <div className="room-price-badge">
                    {formatPrice(room.price)} <span style={{ fontWeight: 400, fontSize: '0.75rem', color: 'var(--slate-500)' }}>/ night</span>
                  </div>
                </div>
                
                <div className="room-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <span className="room-category">{room.category}</span>
                      <h3 className="room-title">{room.name}</h3>
                    </div>
                    <div className="room-rating">
                      <Star size={12} fill="var(--gold-600)" stroke="none" /> {room.rating}
                    </div>
                  </div>

                  <p className="room-desc">{room.description}</p>

                  <div className="room-amenities">
                    {room.amenities.map(am => (
                      <div key={am} title={AMENITIES[am].label} className="amenity-icon" style={{ cursor: 'help' }}>
                        {AMENITIES[am].icon}
                      </div>
                    ))}
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--slate-500)' }}>
                      <Users size={14} /> Max {room.guests}
                    </div>
                  </div>

                  <Button variant="outline" style={{ width: '100%' }} onClick={() => onBook(room)}>
                    Book This Room
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '5rem 0', backgroundColor: 'var(--white)', borderRadius: '8px', border: '1px dashed var(--slate-300)' }}>
            <Search size={48} color="var(--slate-300)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>No rooms found</h3>
            <p style={{ color: 'var(--slate-500)' }}>Try adjusting your search criteria or filters.</p>
            <button 
              onClick={() => window.location.reload()}
              style={{ marginTop: '1rem', color: 'var(--gold-600)', fontWeight: 700, textDecoration: 'underline' }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const ExperienceSection = ({ onDownload }) => (
  <section id="experience" className="experience-section">
    <div className="container">
      <div className="experience-grid">
        <div>
          <SectionHeading title="Experience Elegance" subtitle="Our Philosophy" light={true} />
          <p style={{ color: 'var(--slate-300)', marginBottom: '2rem', fontSize: '1.125rem', lineHeight: 1.7 }}>
            We believe true luxury lies in the details. From our 800-thread count Egyptian cotton sheets 
            to our curated art collection adorning every hall, Velvet & Stone is designed to be an 
            immersive experience for the senses.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '3rem' }}>
            <div className="stat-box">
              <h4 className="stat-number">24/7</h4>
              <p className="stat-label">Concierge</p>
            </div>
            <div className="stat-box">
              <h4 className="stat-number">3</h4>
              <p className="stat-label">Michelin Stars</p>
            </div>
          </div>
          <div style={{ marginTop: '3rem' }}>
             <Button variant="gold" onClick={onDownload}>Download Brochure</Button>
          </div>
        </div>
        <div className="experience-image-wrapper">
          <div className="experience-image-border"></div>
          <img 
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=1000" 
            alt="Hotel Interior" 
            className="experience-img"
          />
        </div>
      </div>
    </div>
  </section>
);