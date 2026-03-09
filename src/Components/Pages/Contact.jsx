import { useState } from "react";
import axios from "axios";
import "../../Styles/Pages/Contact.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
const LOCAL_REQUESTS_KEY = "backoffice_local_requests";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    industry: "",
    companySize: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      await axios.post(`${API_BASE_URL}/api/request-demo`, formData);
      setSubmitMessage(
        "Thank you! Your demo request has been submitted successfully.",
      );
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        industry: "",
        companySize: "",
        notes: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      const localItem = {
        id: `local-${Date.now()}`,
        ...formData,
        status: "new",
        createdAt: new Date().toISOString(),
      };
      const existing = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || "[]");
      existing.unshift(localItem);
      localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(existing));
      setSubmitMessage(
        "Backend is unavailable right now. Your request was saved locally and is visible in Backoffice.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Contact Us</h1>
          <p>Get in touch with our team or request a personalized demo</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-section">
              <h3>Get in Touch</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">@</div>
                  <div>
                    <h4>Email</h4>
                    <p>info@anubisfds.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">TEL</div>
                  <div>
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">LOC</div>
                  <div>
                    <h4>Address</h4>
                    <p>
                      123 Financial District
                      <br />
                      New York, NY 10004
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h3>Office Hours</h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
              <p>24/7 Emergency Support Available</p>
            </div>

            <div className="info-section">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-link">
                  LinkedIn
                </a>
                <a href="#" className="social-link">
                  Twitter
                </a>
                <a href="#" className="social-link">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h3>Request a Demo</h3>
            <p>
              Fill out the form below and we'll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="industry">Industry *</label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Industry</option>
                    <option value="banking">Banking & Finance</option>
                    <option value="fintech">Fintech</option>
                    <option value="payments">Payment Processing</option>
                    <option value="retail">E-commerce & Retail</option>
                    <option value="investment">Investment Firms</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="companySize">Company Size *</label>
                  <select
                    id="companySize"
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Company Size</option>
                    <option value="startup">Startup (1-50)</option>
                    <option value="small">Small (51-200)</option>
                    <option value="medium">Medium (201-1000)</option>
                    <option value="large">Large (1000+)</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="message">Additional Message</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Add request notes, objectives, or expected timeline..."
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>

            {submitMessage && (
              <div
                className={`submit-message ${
                  submitMessage.includes("Thank you") ? "success" : "error"
                }`}
              >
                {submitMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

