import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./pages/Home";
import BackofficeLogin from "./pages/BackofficeLogin";
import BackofficeDashboard from "./pages/BackofficeDashboard";
import Features from "./Components/Pages/Features";
import Industries from "./Components/Pages/Industries";
import Solutions from "./Components/Pages/Solutions";
import Pricing from "./Components/Pages/Pricing";
import About from "./Components/Pages/About";
import Careers from "./Components/Pages/Careers";
import Contact from "./Components/Pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import "./App.css";

function AppRoutes() {
  const location = useLocation();
  const isBackofficeArea =
    location.pathname === "/login" || location.pathname.startsWith("/backoffice");

  return (
    <div className="app">
      {!isBackofficeArea && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/login" element={<BackofficeLogin />} />
          <Route path="/backoffice" element={<BackofficeDashboard />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isBackofficeArea && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
