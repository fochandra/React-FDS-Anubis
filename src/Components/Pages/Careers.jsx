import "../../Styles/Pages/Careers.css";

function Careers() {
  return (
    <div className="careers-page">
      <div className="container">
        <div className="page-header">
          <h1>Join Our Team</h1>
          <p>
            Help us build the future of fraud detection and financial security
          </p>
        </div>

        <div className="careers-intro">
          <div className="intro-content">
            <h2>Why Anubis Fraud Detection System?</h2>
            <p>
              At Anubis Fraud Detection System, we're not just fighting fraud - we're pioneering
              the next generation of financial security. Join a team of
              passionate innovators who are making a real difference in
              protecting global financial systems.
            </p>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-icon">BUILD</div>
                <h4>Innovative Work</h4>
                <p>
                  Work with cutting-edge AI and machine learning technologies
                </p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">GLOBAL</div>
                <h4>Global Impact</h4>
                <p>Your work protects millions of people worldwide</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">GROW</div>
                <h4>Growth Opportunities</h4>
                <p>Continuous learning and career advancement</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">BAL</div>
                <h4>Work-Life Balance</h4>
                <p>Flexible hours and remote work options</p>
              </div>
            </div>
          </div>
          <div className="intro-image">
            <div className="placeholder-image">OFFICE</div>
          </div>
        </div>

        <div className="openings-section">
          <h2>Open Positions</h2>
          <div className="job-listings">
            <div className="job-card">
              <div className="job-header">
                <h3>Senior AI Engineer</h3>
                <span className="job-location">Remote / New York</span>
              </div>
              <p className="job-description">
                Lead the development of our machine learning models for fraud
                detection. Experience with Python, TensorFlow, and big data
                processing required.
              </p>
              <div className="job-tags">
                <span className="tag">Python</span>
                <span className="tag">AI/ML</span>
                <span className="tag">TensorFlow</span>
              </div>
              <button className="btn btn-secondary">Apply Now</button>
            </div>

            <div className="job-card">
              <div className="job-header">
                <h3>Security Analyst</h3>
                <span className="job-location">London / Remote</span>
              </div>
              <p className="job-description">
                Analyze security threats and develop strategies to protect
                against financial fraud. Background in cybersecurity and
                financial services preferred.
              </p>
              <div className="job-tags">
                <span className="tag">Security</span>
                <span className="tag">Analysis</span>
                <span className="tag">Finance</span>
              </div>
              <button className="btn btn-secondary">Apply Now</button>
            </div>

            <div className="job-card">
              <div className="job-header">
                <h3>Frontend Developer</h3>
                <span className="job-location">Remote</span>
              </div>
              <p className="job-description">
                Build beautiful and responsive user interfaces for our fraud
                detection platform. React, TypeScript, and modern CSS experience
                required.
              </p>
              <div className="job-tags">
                <span className="tag">React</span>
                <span className="tag">TypeScript</span>
                <span className="tag">CSS</span>
              </div>
              <button className="btn btn-secondary">Apply Now</button>
            </div>

            <div className="job-card">
              <div className="job-header">
                <h3>DevOps Engineer</h3>
                <span className="job-location">Singapore / Remote</span>
              </div>
              <p className="job-description">
                Manage our cloud infrastructure and deployment pipelines.
                Experience with AWS, Docker, and Kubernetes required.
              </p>
              <div className="job-tags">
                <span className="tag">AWS</span>
                <span className="tag">Docker</span>
                <span className="tag">Kubernetes</span>
              </div>
              <button className="btn btn-secondary">Apply Now</button>
            </div>
          </div>
        </div>

        <div className="culture-section">
          <h2>Our Culture</h2>
          <div className="culture-grid">
            <div className="culture-item">
              <h4>Collaboration</h4>
              <p>We believe in the power of teamwork and open communication</p>
            </div>
            <div className="culture-item">
              <h4>Innovation</h4>
              <p>We're constantly pushing boundaries and exploring new ideas</p>
            </div>
            <div className="culture-item">
              <h4>Integrity</h4>
              <p>
                Honesty and ethical behavior are at the core of everything we do
              </p>
            </div>
            <div className="culture-item">
              <h4>Excellence</h4>
              <p>We strive for perfection in our work and results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Careers;


