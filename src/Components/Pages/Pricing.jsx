import "../../Styles/Pages/Pricing.css";

function Pricing() {
  return (
    <div className="pricing-page">
      <div className="container">
        <div className="page-header">
          <h1>Choose Your Plan</h1>
          <p>
            Flexible pricing options designed to scale with your business needs
          </p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Starter</h3>
              <div className="price">
                <span className="amount">$0,5</span>
                <span className="period">/Hit</span>
              </div>
            </div>
            <div className="pricing-features">
              <div className="feature">- Basic fraud detection</div>
              <div className="feature">
                - Scenario: standard scoring per API hit
              </div>
              <div className="feature">- Up to 10,000 API hits</div>
              <div className="feature">- Email support</div>
              <div className="feature">- Basic reporting</div>
              <div className="feature">- Mobile app integration</div>
              <div className="feature quota-note">
                - Overage fee: +100% of per-hit rate for hits above monthly
                quota
              </div>
            </div>
          </div>

          <div className="pricing-card featured">
            <div className="pricing-header">
              <h3>Professional</h3>
              <div className="price">
                <span className="amount">$1</span>
                <span className="period">/Hit</span>
              </div>
              <div className="popular-badge">Most Popular</div>
            </div>
            <div className="pricing-features">
              <div className="feature">- Advanced AI detection</div>
              <div className="feature">
                - Scenario: advanced scoring per API hit
              </div>
              <div className="feature">- Up to 100,000 API hits</div>
              <div className="feature">- Priority support</div>
              <div className="feature">- Advanced analytics</div>
              <div className="feature">- API access</div>
              <div className="feature">- Custom rules</div>
              <div className="feature quota-note">
                - Overage fee: +100% of per-hit rate for hits above monthly
                quota
              </div>
            </div>
          </div>

          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Enterprise</h3>
              <div className="price">
                <span className="amount">Custom</span>
                <span className="period"> Pricing</span>
              </div>
            </div>
            <div className="pricing-features">
              <div className="feature">- Unlimited transactions</div>
              <div className="feature">- Full AI suite</div>
              <div className="feature">- 24/7 dedicated support</div>
              <div className="feature">- Custom integrations</div>
              <div className="feature">- On-premise deployment</div>
              <div className="feature">- SLA guarantee</div>
              <div className="feature enterprise-note">
                - Note: This package is designed for on-premise deployment
                environments.
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-comparison">
          <h2>All Plans Include</h2>
          <div className="comparison-grid">
            <div className="comparison-item">
              <div className="comparison-icon">SECURE</div>
              <h4>Bank-Grade Security</h4>
              <p>Enterprise-level encryption and security protocols</p>
            </div>
            <div className="comparison-item">
              <div className="comparison-icon">ANALYTICS</div>
              <h4>Real-Time Analytics</h4>
              <p>Live dashboards and instant fraud alerts</p>
            </div>
            <div className="comparison-item">
              <div className="comparison-icon">FAST</div>
              <h4>99.9% Uptime</h4>
              <p>Reliable service with minimal downtime</p>
            </div>
            <div className="comparison-item">
              <div className="comparison-icon">UPDATE</div>
              <h4>Regular Updates</h4>
              <p>Continuous improvements and new features</p>
            </div>
          </div>
        </div>

        <div className="pricing-faq">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I change plans anytime?</h4>
              <p>
                Yes, you can upgrade or downgrade your plan at any time. Changes
                take effect immediately.
              </p>
            </div>
            <div className="faq-item">
              <h4>Is there a setup fee?</h4>
              <p>
                No setup fees for our standard plans. Enterprise plans may
                include implementation costs.
              </p>
            </div>
            <div className="faq-item">
              <h4>Do you offer refunds?</h4>
              <p>
                We offer a 30-day money-back guarantee for all new
                subscriptions.
              </p>
            </div>
            <div className="faq-item">
              <h4>What payment methods do you accept?</h4>
              <p>
                We accept all major credit cards, wire transfers, and ACH
                payments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
