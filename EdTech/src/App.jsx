import React, { useState, useEffect, useMemo } from 'react';
import { 
  Menu, X, Search, BookOpen, Clock, CheckCircle, Loader, 
  CreditCard, ShieldCheck, User, Calendar, Lock 
} from 'lucide-react';
import { COURSE_CATEGORIES, INITIAL_COURSES } from './Utils.jsx';
import { Button, CourseCard, Toast } from './Components.jsx';
import { HeroSection, StatsSection } from './Pages.jsx';
import { formatPrice } from './Utils.jsx';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [courses] = useState(INITIAL_COURSES);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesCategory = selectedCategory === 'all' || course.exam === selectedCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.faculty.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [courses, selectedCategory, searchQuery]);

  const handleEnroll = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCourse(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      cardNumber: '',
      expiry: '',
      cvv: ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowModal(false);
      setShowToast(true);
      setSelectedCourse(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
      });

      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="flex justify-between items-center">
            <div className="logo">
              <div className="logo-icon">
                <BookOpen size={28} />
              </div>
              <span>EduPrime</span>
            </div>

            <ul className="nav-menu">
              <li><a href="#home" className="nav-link">Home</a></li>
              <li><a href="#courses" className="nav-link">Courses</a></li>
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>

            <div className="flex items-center gap-4">
              <Button variant="primary">Login</Button>
              <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Courses Section */}
      <section id="courses" className="section-courses">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Browse Our <span className="text-gradient">Top Courses</span>
            </h2>
            <p className="section-subtitle">
              Filter by exam category or search specifically for topics and faculty members.
            </p>
          </div>

          {/* Category Filters */}
          <div className="filter-section">
            <div className="category-filters">
              {COURSE_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="search-box">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search courses or faculty..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Course Grid */}
          <div className="course-grid">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} onClick={handleEnroll} />
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--slate-600)' }}>
              <p className="text-lg">No courses found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Enrollment Modal */}
      {showModal && selectedCourse && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>
              <X size={20} />
            </button>

            <h2 className="modal-title">{selectedCourse.title}</h2>
            <p className="modal-subtitle">You're enrolling in {selectedCourse.title}</p>

            <div className="info-grid">
              <div className="info-item">
                <Clock size={20} className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Access Period</span>
                  <span className="info-value">{selectedCourse.duration}</span>
                </div>
              </div>
              <div className="info-item">
                <CheckCircle size={20} className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Certificate</span>
                  <span className="info-value">Included</span>
                </div>
              </div>
            </div>

            <form className="payment-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  className="form-input"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  maxLength="19"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    className="form-input"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    className="form-input"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    maxLength="3"
                    required
                  />
                </div>
              </div>

              <div className="security-notice">
                <ShieldCheck size={20} />
                <span className="font-semibold">SSL Secure 256-bit Encrypted Payment</span>
              </div>

              <Button 
                variant="dark" 
                className="w-full"
                style={{ marginTop: '1rem', width: '100%' }}
              >
                {loading ? (
                  <>
                    <Loader size={20} className="spinner" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard size={20} />
                    Pay {formatPrice(selectedCourse.price)}
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <Toast 
          message="Successfully enrolled! Check your email for course access."
          onClose={() => setShowToast(false)}
        />
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="loading-overlay">
          <Loader size={48} className="spinner" style={{ color: 'var(--primary)' }} />
        </div>
      )}
    </div>
  );
}

export default App;