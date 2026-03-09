import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Advanced Fraud Detection System
              <span className="hero-subtitle">Powered by AI</span>
            </h1>
            <p className="hero-description">
              Protect your business with Anubis Fraud Detection System - the most sophisticated
              fraud detection system that uses cutting-edge artificial
              intelligence to identify and prevent fraudulent activities in
              real-time.
            </p>
          </div>
          <div className="hero-visual">
            <div className="video-placeholder">
              <div className="video-overlay">
                <div className="play-button">
                  <svg
                    width="60"
                    height="60"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M8 5v14l11-7z" fill="white" />
                  </svg>
                </div>
                <p>Watch our product demo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-preview">
        <div className="container">
          <h2 className="section-title">Why Choose Anubis Fraud Detection System?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>99.9% Accuracy</h3>
              <p>
                Industry-leading detection accuracy with minimal false positives
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Real-time Processing</h3>
              <p>Instant fraud detection and alerts for immediate response</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Advanced Analytics</h3>
              <p>
                Comprehensive reporting and insights for better decision making
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 3l2.8 5.6L21 9.5l-4.5 4.3 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.5l6.2-.9L12 3z"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>AI</h3>
              <p>
                Adaptive AI models detect anomalous patterns and fraud risks
                faster with higher accuracy.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 3H4v6M14 21h6v-6M4 14v7h7M20 10V3h-7"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 8h8v8H8z"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Investigation Tools</h3>
              <p>
                Unified investigation toolkit to trace case timelines, account
                relationships, and transaction evidence quickly.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 21s7-4 7-10V5l-7-2-7 2v6c0 6 7 10 7 10z"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 11h6M9 14h4M9 8h6"
                    stroke="var(--gold-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>OSINT</h3>
              <p>
                Open-source intelligence integration to enrich data, verify
                identities, and strengthen fraud investigations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="container">
          <div className="video-content">
            <h2>See Anubis Fraud Detection System in Action</h2>
            <p>
              Watch how our AI-powered fraud detection system protects
              businesses worldwide
            </p>
            <div className="video-grid">
              <div className="video-item">
                <div className="video-thumbnail">
                  <img
                    src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                    alt="Product Demo"
                  />
                  <div className="video-play-overlay">
                    <div className="play-icon">PLAY</div>
                  </div>
                </div>
                <h3>Complete System Overview</h3>
                <p>
                  Learn how Anubis Fraud Detection System integrates with your existing systems
                </p>
              </div>
              <div className="video-item">
                <div className="video-thumbnail">
                  <img
                    src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                    alt="Case Study"
                  />
                  <div className="video-play-overlay">
                    <div className="play-icon">PLAY</div>
                  </div>
                </div>
                <h3>Real-world Success Stories</h3>
                <p>See how companies reduced fraud by 95% with our solution</p>
              </div>
              <div className="video-item">
                <div className="video-thumbnail">
                  <img
                    src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                    alt="Tutorial"
                  />
                  <div className="video-play-overlay">
                    <div className="play-icon">PLAY</div>
                  </div>
                </div>
                <h3>Quick Start Guide</h3>
                <p>Get up and running in under 30 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Protect Your Business?</h2>
            <p>
              Join thousands of companies that trust Anubis Fraud Detection System to safeguard
              their operations
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary btn-large">
                Start Free Trial
              </Link>
              <Link to="/pricing" className="btn btn-secondary btn-large">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;


