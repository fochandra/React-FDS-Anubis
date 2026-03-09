import "../../Styles/Pages/About.css";

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>About Anubis Fraud Detection System</h1>
          <p>
            Leading the fight against financial fraud with cutting-edge AI
            technology
          </p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              Anubis Fraud Detection System is dedicated to protecting financial institutions and
              businesses from the growing threat of fraud. We combine advanced
              artificial intelligence with deep financial expertise to provide
              comprehensive fraud detection and prevention solutions.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2020, Anubis Fraud Detection System emerged from the recognition that
              traditional fraud detection methods were no longer sufficient
              against sophisticated cyber threats. Our team of financial
              experts, data scientists, and security professionals came together
              to create a revolutionary approach to fraud prevention.
            </p>
          </div>

          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Financial Institutions Protected</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">$2B+</div>
              <div className="stat-label">Fraud Prevented</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.7%</div>
              <div className="stat-label">Detection Accuracy</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Global Support</div>
            </div>
          </div>

          <div className="team-section">
            <h2>Leadership Team</h2>
            <div className="team-grid">
              <div className="team-member">
                <div className="member-avatar">CEO</div>
                <h4>Dr. Sarah Chen</h4>
                <p className="member-role">CEO & Co-Founder</p>
                <p className="member-bio">
                  Former head of fraud prevention at major banks with 15+ years
                  in financial security.
                </p>
              </div>
              <div className="team-member">
                <div className="member-avatar">CTO</div>
                <h4>Michael Rodriguez</h4>
                <p className="member-role">CTO & Co-Founder</p>
                <p className="member-bio">
                  AI expert with PhD in Machine Learning, previously at leading
                  tech companies.
                </p>
              </div>
              <div className="team-member">
                <div className="member-avatar">CCO</div>
                <h4>David Thompson</h4>
                <p className="member-role">Chief Compliance Officer</p>
                <p className="member-bio">
                  Regulatory expert ensuring all solutions meet global
                  compliance standards.
                </p>
              </div>
            </div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">SEC</div>
                <h4>Security First</h4>
                <p>
                  Every decision we make prioritizes the security and protection
                  of our clients' assets.
                </p>
              </div>
              <div className="value-item">
                <div className="value-icon">INNO</div>
                <h4>Innovation</h4>
                <p>
                  We continuously push the boundaries of what's possible in
                  fraud detection technology.
                </p>
              </div>
              <div className="value-item">
                <div className="value-icon">PART</div>
                <h4>Partnership</h4>
                <p>
                  We work closely with our clients to understand their unique
                  challenges and needs.
                </p>
              </div>
              <div className="value-item">
                <div className="value-icon">EXC</div>
                <h4>Excellence</h4>
                <p>
                  We strive for perfection in everything we do, from code
                  quality to customer service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;


