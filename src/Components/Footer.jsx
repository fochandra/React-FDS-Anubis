import { Link } from "react-router-dom";
import "../Styles/Footer.css";

function AnubisLogoAnimated({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      className="anubis-logo"
    >
      <defs>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="50%" stopColor="#FFC300" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>

      <polygon
        points="256,40 472,432 40,432"
        fill="none"
        stroke="url(#gold)"
        strokeWidth="18"
      />
      <line
        x1="120"
        y1="360"
        x2="392"
        y2="360"
        stroke="url(#gold)"
        strokeWidth="6"
      />
      <line
        x1="160"
        y1="290"
        x2="352"
        y2="290"
        stroke="url(#gold)"
        strokeWidth="6"
      />
      <line
        x1="200"
        y1="220"
        x2="312"
        y2="220"
        stroke="url(#gold)"
        strokeWidth="6"
      />
      <path d="M170 210 L210 120 L230 210 Z" fill="url(#gold)" />
      <path d="M342 210 L302 120 L282 210 Z" fill="url(#gold)" />
      <path
        d="M256 180
           C210 180, 180 220, 180 260
           C180 330, 220 380, 256 400
           C292 380, 332 330, 332 260
           C332 220, 302 180, 256 180 Z"
        fill="url(#gold)"
      />
      <ellipse
        cx="256"
        cy="270"
        rx="70"
        ry="28"
        fill="#000"
        stroke="url(#gold)"
        strokeWidth="6"
      />
      <circle cx="256" cy="270" r="14" fill="url(#gold)" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-left">
          <div className="footer-logo">
            <AnubisLogoAnimated size={40} />
            <h3>Anubis</h3>
          </div>
          <p>
            Enterprise-grade Fraud Detection & AML Intelligence platform built
            for fintech, banking, and digital ecosystems.
          </p>
        </div>

        <div className="footer-links">
          <h4>Product</h4>
          <Link to="/features">Features</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/pricing">Pricing</Link>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
        </div>
      </div>

      <div className="footer-bottom">
        (c) {new Date().getFullYear()} Anubis - All rights reserved
      </div>
    </footer>
  );
}


