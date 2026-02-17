import React, { useState } from 'react';
import { Info, X, Calendar, Users, ArrowRight, CheckCircle, Loader, CreditCard } from 'lucide-react';
import { formatPrice } from './Utils.jsx';

export const Toast = ({ message, onClose }) => (
  <div className="toast animate-slideInRight">
    <Info size={20} className="toast-icon" />
    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>{message}</p>
    <button onClick={onClose} className="toast-close"><X size={16} /></button>
  </div>
);

export const Button = ({ children, variant = 'primary', onClick, className = '', icon: Icon, disabled = false, type="button" }) => {
  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {children}
      {Icon && <Icon size={18} style={{ marginLeft: '0.5rem' }} />}
    </button>
  );
};

export const SectionHeading = ({ title, subtitle, light = false }) => (
  <div className={`section-heading animate-slideUp ${light ? 'light' : ''}`}>
    <span className="section-subtitle">
      {subtitle}
    </span>
    <h2 className="section-title">
      {title}
    </h2>
    <div className="section-divider"></div>
  </div>
);

export const SearchBar = ({ onSearch, isSearching }) => {
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    onSearch({ dates, guests });
  };

  return (
    <div className="search-bar-wrapper animate-slideUp">
      <div className="search-grid">
        <div className="search-field">
          <label className="search-label">Check In</label>
          <div className="search-input-group">
            <Calendar size={18} className="search-icon" />
            <input 
              type="date" 
              className="search-input"
              onChange={(e) => setDates({...dates, checkIn: e.target.value})}
            />
          </div>
        </div>
        
        <div className="search-field">
          <label className="search-label">Check Out</label>
          <div className="search-input-group">
            <Calendar size={18} className="search-icon" />
            <input 
              type="date" 
              className="search-input"
              onChange={(e) => setDates({...dates, checkOut: e.target.value})}
            />
          </div>
        </div>

        <div className="search-field">
          <label className="search-label">Guests</label>
          <div className="search-input-group">
            <Users size={18} className="search-icon" />
            <select 
              className="search-input"
              style={{ cursor: 'pointer' }}
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
            >
              {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
            </select>
          </div>
        </div>

        <Button variant="primary" style={{ height: '100%', width: '100%' }} onClick={handleSearch} disabled={isSearching}>
          {isSearching ? 'Searching...' : 'Check Availability'}
        </Button>
      </div>
    </div>
  );
};

export const BookingDrawer = ({ isOpen, onClose, room, nights = 3 }) => {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !room) return null;

  const total = room.price * nights;
  const taxes = total * 0.12;
  const grandTotal = total + taxes;

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(2);
    }, 1500); 
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setStep(1), 300);
  };

  return (
    <div className="drawer-backdrop">
      <div className="drawer animate-slideInRight">
        {step === 1 ? (
          <>
            <div className="drawer-header">
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}>Your Reservation</h3>
              <button onClick={handleClose} style={{ padding: '0.5rem', borderRadius: '50%' }}><X size={20} /></button>
            </div>

            <div className="drawer-content">
              {/* Room Recap */}
              <div className="summary-card">
                <img src={room.image} className="summary-img" alt="" />
                <div>
                  <h4 style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}>{room.name}</h4>
                  <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--slate-500)', marginTop: '0.25rem' }}>{room.category} • {room.guests} Guests</p>
                  <p style={{ color: 'var(--gold-600)', fontWeight: 700, fontSize: '0.875rem', marginTop: '0.25rem' }}>{formatPrice(room.price)} / night</p>
                </div>
              </div>

              {/* Date Selection */}
              <div className="summary-date-row">
                <div style={{ fontSize: '0.875rem' }}>
                  <p style={{ color: 'var(--slate-400)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700 }}>Check In</p>
                  <p style={{ fontWeight: 700 }}>Oct 24, 2024</p>
                </div>
                <ArrowRight size={16} color="var(--slate-300)" />
                <div style={{ fontSize: '0.875rem', textAlign: 'right' }}>
                  <p style={{ color: 'var(--slate-400)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700 }}>Check Out</p>
                  <p style={{ fontWeight: 700 }}>Oct 27, 2024</p>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '2rem' }}>
                 <span style={{ color: 'var(--slate-500)' }}>Duration</span>
                 <span style={{ fontWeight: 700 }}>{nights} Nights</span>
              </div>

              {/* Pricing */}
              <div style={{ marginBottom: '2rem' }}>
                <div className="price-row">
                  <span>Room rate ({nights} nights)</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="price-row">
                  <span>Taxes & Fees (12%)</span>
                  <span>{formatPrice(taxes)}</span>
                </div>
                <div className="total-row">
                  <span>Total Due</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              {/* Guest Form */}
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Guest Details</p>
                <div className="input-group"><input type="text" placeholder="Full Name" className="input-field" /></div>
                <div className="input-group"><input type="email" placeholder="Email Address" className="input-field" /></div>
                <div className="input-group"><input type="tel" placeholder="Phone Number" className="input-field" /></div>
              </div>
            </div>

            <div className="drawer-footer">
              <Button variant="primary" style={{ width: '100%' }} onClick={handleConfirm} disabled={isProcessing} icon={isProcessing ? Loader : CreditCard}>
                {isProcessing ? 'Processing...' : `Pay ${formatPrice(grandTotal)}`}
              </Button>
              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--slate-400)', marginTop: '0.75rem' }}>Secure encrypted transaction</p>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '2.5rem', textAlign: 'center' }} className="animate-fadeIn">
            <div style={{ width: '6rem', height: '6rem', backgroundColor: 'var(--green-100)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--green-600)', marginBottom: '1.5rem' }} className="animate-pulse">
              <CheckCircle size={48} />
            </div>
            <h3 style={{ fontSize: '1.875rem', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>Confirmed!</h3>
            <p style={{ color: 'var(--slate-500)', marginBottom: '2rem', maxWidth: '300px' }}>
              Your stay at <span style={{ color: 'var(--slate-900)', fontWeight: 700 }}>Velvet & Stone</span> has been secured. A receipt has been sent to your email.
            </p>
            <Button variant="outline" onClick={handleClose}>Back to Home</Button>
          </div>
        )}
      </div>
    </div>
  );
};