import React from 'react';
import { CheckCircle, X } from 'lucide-react';
import { formatPrice } from './Utils.jsx';

export const Button = ({ children, variant = 'primary', onClick, className = '', icon: Icon }) => {
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    dark: 'btn-dark'
  };

  return (
    <button 
      className={`btn ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
};

export const Toast = ({ message, onClose }) => (
  <div className="toast">
    <CheckCircle size={20} className="toast-icon" />
    <span className="font-semibold">{message}</span>
    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', marginLeft: '0.5rem' }}>
      <X size={18} />
    </button>
  </div>
);

export const CourseCard = ({ course, onClick }) => (
  <div className="course-card" onClick={() => onClick(course)}>
    <div className="card-image">
      <img src={course.image} alt={course.title} />
      <span className="card-tag">{course.tag}</span>
    </div>
    <div className="card-body">
      <h3 className="card-title">{course.title}</h3>

      <div className="card-faculty">
        <span>By {course.faculty}</span>
      </div>

      <div className="card-stats">
        <div className="card-stat">
          <span>⭐ {course.rating}</span>
        </div>
        <div className="card-stat">
          <span>👥 {course.students}</span>
        </div>
        <div className="card-stat">
          <span>🕒 {course.duration}</span>
        </div>
      </div>

      <ul className="card-features">
        {course.features.map((feature, idx) => (
          <li key={idx} className="card-feature">
            <CheckCircle size={16} className="feature-icon" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="card-footer">
        <div className="card-price">
          <span className="price-current">{formatPrice(course.price)}</span>
          <span className="price-old">{formatPrice(course.oldPrice)}</span>
        </div>
        <Button variant="primary">Enroll Now</Button>
      </div>
    </div>
  </div>
);