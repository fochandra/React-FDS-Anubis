import "../../Styles/Pages/Features.css";

function Features() {
  return (
    <div className="features-page">
      <div className="container">
        <div className="page-header">
          <h1>Advanced Fraud Detection Features</h1>
          <p>
            Comprehensive fraud prevention and AML intelligence solutions
            powered by cutting-edge AI technology
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon icon-monitoring">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M3 6h18v11H3V6zM8 20h8M12 17v3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Real-Time Transaction Monitoring</h3>
            <p>
              Advanced algorithms analyze transactions in real-time, detecting
              suspicious patterns and potential fraud before it impacts your
              business.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon icon-ai">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M9 9h6v6H9V9z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 3v3M12 18v3M3 12h3M18 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>AI-Powered Risk Assessment</h3>
            <p>
              Machine learning models continuously learn from transaction
              patterns to provide accurate risk scoring and automated
              decision-making.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon icon-analytics">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4 20V10M10 20V4M16 20v-7M22 20v-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Behavioral Analytics</h3>
            <p>
              Deep analysis of user behavior patterns to identify anomalies and
              prevent account takeover attempts.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon icon-network">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 3v5M12 16v5M4 8l4 3-4 3M20 8l-4 3 4 3M8 11h8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <h3>Multi-Channel Integration</h3>
            <p>
              Seamlessly integrate with mobile apps, web platforms, ATMs, and
              POS systems for comprehensive coverage.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon icon-reporting">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M7 3h8l4 4v14H7V3z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 3v4h4M10 14h6M10 18h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Advanced Reporting</h3>
            <p>
              Detailed analytics and customizable reports to track fraud trends
              and system performance.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon icon-compliance">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 3l7 3v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Regulatory Compliance</h3>
            <p>
              Built-in compliance with AML regulations including KYC, sanctions
              screening, and transaction reporting.
            </p>
          </div>
        </div>

        <div className="features-stats">
          <div className="stat-item">
            <div className="stat-number">99.7%</div>
            <div className="stat-label">Detection Accuracy</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">85%</div>
            <div className="stat-label">Reduction in False Positives</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Real-Time Monitoring</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Financial Institutions Protected</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
