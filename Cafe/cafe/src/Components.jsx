import React from 'react';
import { ShoppingBag, X, Star, Trash2, ArrowRight } from 'lucide-react';

export const Button = ({ children, variant = 'primary', className = '', onClick, icon: Icon, type = "button", disabled = false, style = {} }) => {
  return (
    <button 
      type={type} 
      disabled={disabled} 
      onClick={onClick} 
      className={`btn btn-${variant} ${className}`}
      style={style}
    >
      {children}
      {Icon && <Icon size={16} />}
    </button>
  );
};

export const SectionHeading = ({ title, subtitle, centered = true }) => (
  <div className={`section-heading animate-slideUp ${centered ? 'centered' : 'left'}`}>
    <span className="section-subtitle">{subtitle}</span>
    <h2 className="section-title">
      {title}
      <span className="title-decoration"></span>
    </h2>
  </div>
);

export const MenuItemCard = ({ item, onAdd }) => (
  <div className="menu-card animate-fadeIn">
    <div className="card-image-wrapper">
      <img 
        src={item.image} 
        alt={item.name} 
        className="card-image"
      />
      <div className="card-overlay"></div>
      
      {item.popular && (
        <span className="popular-tag">
          <Star size={12} fill="currentColor" /> Popular
        </span>
      )}

      <button 
        onClick={(e) => {
          e.stopPropagation();
          onAdd(item);
        }}
        className="add-btn"
        aria-label="Add to cart"
      >
        <ShoppingBag size={20} />
      </button>
    </div>

    <div className="card-content">
      <div className="card-header">
        <h3 className="card-title">{item.name}</h3>
        <span className="card-price">${item.price.toFixed(2)}</span>
      </div>
      <p className="card-desc">{item.description}</p>
      <div className="card-rating">
        <Star size={16} fill="currentColor" />
        <span>{item.rating}</span>
      </div>
    </div>
  </div>
);

export const CartDrawer = ({ isOpen, onClose, cart, onRemove, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <div 
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Your Order</h2>
          <button onClick={onClose}>
            <X size={24} color="#57534e" />
          </button>
        </div>

        <div className="drawer-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={64} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>Your cart is empty.</p>
              <Button variant="text" onClick={onClose}>Browse Menu</Button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="cart-item animate-fadeIn">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 'bold' }}>{item.name}</h4>
                  <p style={{ color: '#b45309', fontWeight: 'bold' }}>${item.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => onRemove(idx)}
                  className="cart-remove-btn"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.125rem' }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Button 
            variant="primary" 
            className="w-full" 
            style={{ width: '100%' }}
            icon={ArrowRight} 
            onClick={onCheckout}
            disabled={cart.length === 0}
          >
            Checkout Now
          </Button>
        </div>
      </div>
    </>
  );
};