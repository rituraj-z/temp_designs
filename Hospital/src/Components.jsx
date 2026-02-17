import React, { useState } from 'react';
import { Info, X, Calendar, User, Search, CheckCircle, Loader, ShieldCheck, Clock } from 'lucide-react';
import { formatCurrency } from './Utils.jsx';

export const Toast = ({ message, onClose }) => (
  <div className="toast animate-slideInRight">
    <Info size={20} />
    <span>{message}</span>
    <X size={18} onClick={onClose} style={{ cursor: 'pointer' }} />
  </div>
);

export const Button = ({ children, variant = 'primary', size = 'md', onClick, icon }) => {
  const className = variant === 'outline' ? 'btn btn-outline' : size === 'sm' ? 'btn btn-primary-sm' : 'btn btn-primary';
  return (
    <button className={className} onClick={onClick}>
      {icon && icon}
      {children}
    </button>
  );
};

export const SectionHeader = ({ badge, title, center }) => (
  <div className="section-header" style={{ textAlign: center ? 'center' : 'left' }}>
    <div className="section-badge">{badge}</div>
    <h2 className="section-title">{title}</h2>
    <div className="section-accent" style={{ margin: center ? '1.5rem auto' : '1.5rem 0' }}></div>
  </div>
);

export const SearchBar = ({ onSearch }) => {
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');

  return (
    <div className="search-container">
      <div className="search-box animate-slideUp">
        <div className="search-group">
          <label><User size={14} />Your Name</label>
          <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="search-group">
          <label><Search size={14} />Doctor / Specialty</label>
          <input type="text" placeholder="Search doctors or specialties" value={specialty} onChange={(e) => setSpecialty(e.target.value)} />
        </div>
        <Button onClick={() => onSearch(name, specialty)} icon={<Search size={18} />}>Search</Button>
      </div>
    </div>
  );
};

export const BookingModal = ({ doctor, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', date: '' });

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => onSuccess(), 2000);
    }, 2000);
  };

  if (!doctor) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="drawer animate-slideInRight" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Book Appointment</h3>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="drawer-body">
          {success ? (
            <div className="success-view">
              <div className="success-icon"><CheckCircle size={80} /></div>
              <h2>Booking Confirmed!</h2>
              <p>Your appointment with {doctor.name} has been scheduled.</p>
              <p>A confirmation SMS and email have been sent to your registered contact details.</p>
              <Button onClick={onClose}>Done</Button>
            </div>
          ) : (
            <>
              <div className="booking-summary">
                <img src={doctor.image} alt={doctor.name} className="mini-avatar" />
                <div className="summary-text">
                  <h4>{doctor.name}</h4>
                  <p>{doctor.specialty.toUpperCase()}</p>
                  <span className="price-tag">{formatCurrency(doctor.fee)}</span>
                </div>
              </div>

              <div className="form-section">
                <h5>Patient Information</h5>
                <div className="input-row">
                  <User size={20} className="input-icon" />
                  <input 
                    type="text" 
                    className="styled-input" 
                    placeholder="Full Name" 
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                  />
                </div>
                <div className="input-row">
                  <ShieldCheck size={20} className="input-icon" />
                  <input 
                    type="tel" 
                    className="styled-input" 
                    placeholder="Phone Number" 
                    value={form.phone}
                    onChange={(e) => setForm({...form, phone: e.target.value})}
                  />
                </div>
                <div className="input-row">
                  <Calendar size={20} className="input-icon" />
                  <input 
                    type="date" 
                    className="styled-input" 
                    value={form.date}
                    onChange={(e) => setForm({...form, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="payment-summary">
                <div className="row"><span>Consultation Fee</span><strong>{formatCurrency(doctor.fee)}</strong></div>
                <div className="row"><span>Booking Fee</span><strong>$5.00</strong></div>
                <div className="row total"><span>Total</span><strong>{formatCurrency(doctor.fee + 5)}</strong></div>
              </div>

              <Button onClick={handleSubmit} icon={loading ? <Loader size={18} className="animate-spin" /> : <CheckCircle size={18} />}>
                {loading ? 'Processing...' : 'Confirm Booking'}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
