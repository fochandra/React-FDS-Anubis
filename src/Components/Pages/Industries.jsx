import { useState, useEffect } from "react";
import axios from "axios";
import "../../Styles/Pages/Industries.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

function Industries() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/news`);
        setNews(response.data);
      } catch (error) {
        console.error("Error fetching news:", error);
        setNews([
          {
            id: 1,
            title: "Anubis Fraud Detection System Revolutionizes Fraud Detection in Banking",
            date: "2024-03-01",
            excerpt:
              "New AI-powered system reduces false positives by 85% in major banking institutions.",
            content:
              "Anubis Fraud Detection System has successfully implemented its advanced fraud detection system in several major banks, resulting in an 85% reduction in false positives while maintaining 99.7% accuracy in detecting fraudulent transactions.",
            category: "Banking",
          },
          {
            id: 2,
            title: "Fintech Companies Adopt ANUBIS AML Intelligence Platform",
            date: "2024-02-15",
            excerpt:
              "Leading fintech companies integrate ANUBIS platform for enhanced compliance and risk management.",
            content:
              "Multiple fintech startups have adopted Anubis Fraud Detection System's AML intelligence platform, enabling them to achieve full compliance with regulatory requirements while streamlining their operations.",
            category: "Fintech",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="industries-page">
        <div className="container">
          <div className="loading">Loading news...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="industries-page">
      <div className="container">
        <div className="page-header">
          <h1>Latest News & Industry Updates</h1>
          <p>
            Stay informed about the latest developments in fraud detection, AML
            compliance, and financial technology
          </p>
        </div>

        <div className="news-grid">
          {news.map((item) => (
            <article key={item.id} className="news-card">
              <div className="news-meta">
                <span className="news-category">{item.category}</span>
                <span className="news-date">{formatDate(item.date)}</span>
              </div>
              <h3 className="news-title">{item.title}</h3>
              <p className="news-excerpt">{item.excerpt}</p>
              <div className="news-content">
                <p>{item.content}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="news-cta">
          <h2>Stay Updated</h2>
          <p>
            Subscribe to our newsletter for the latest industry insights and
            product updates.
          </p>
          <div className="subscribe-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Industries;



