import React from 'react';
import { Award, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from './Components.jsx';

export const HeroSection = () => (
  <section className="hero">
    <div className="container">
      <div className="hero-content">
        <div className="badge" style={{ marginBottom: '2rem' }}>
          <Award size={20} />
          <span>Official 2026 Prep Partner</span>
        </div>

        <h1 className="hero-title">
          Excellence in <span className="text-gradient">Digital Education</span>
        </h1>

        <p className="hero-subtitle">
          Join India's most results-driven learning community for JEE, NEET, and Foundation courses.
        </p>

        <div className="hero-buttons">
          <Button variant="primary" icon={ArrowRight}>
            Explore Courses
          </Button>
          <Button variant="secondary" icon={ShieldCheck}>
            Request Demo
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export const StatsSection = () => (
  <section className="stats-section">
    <div className="container">
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-value">500k+</div>
          <div className="stat-label">Active Learners</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">250+</div>
          <div className="stat-label">Expert Mentors</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">94%</div>
          <div className="stat-label">Success Rate</div>
        </div>
      </div>
    </div>
  </section>
);