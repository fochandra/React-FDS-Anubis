import "../../Styles/Pages/Solutions.css";

const coreCapabilities = [
  "Real-time transaction monitoring and alerting",
  "AI risk scoring and anomaly detection",
  "Case management with investigation timeline",
  "Custom rules and scenario-based controls",
  "Regulatory-ready audit logs and reporting",
  "API and webhook integration support",
];

const basicServices = [
  "Onboarding and implementation guidance",
  "Role-based dashboard and user access controls",
  "Email and in-app risk alerts",
  "Standard monthly fraud performance report",
  "Knowledge base and technical documentation",
  "Business-hours support with SLA response",
];

const industryPackages = [
  {
    code: "BANK",
    icon: "bank",
    name: "Banking & Finance",
    features: [
      "Account takeover and mule account detection",
      "Card-not-present fraud monitoring",
      "Branch, ATM, and digital channel correlation",
      "Enhanced AML and sanctions screening",
    ],
  },
  {
    code: "PAY",
    icon: "pay",
    name: "Payment Processing",
    features: [
      "Merchant risk profiling and scoring",
      "Chargeback and dispute pattern detection",
      "Velocity checks by card, device, and IP",
      "Cross-border transaction risk controls",
    ],
  },
  {
    code: "DIGI",
    icon: "digi",
    name: "Digital Banking",
    features: [
      "Mobile session integrity monitoring",
      "Device fingerprint and behavioral biometrics",
      "Suspicious login and transfer prevention",
      "Real-time beneficiary risk verification",
    ],
  },
  {
    code: "FIN",
    icon: "fin",
    name: "Fintech Platforms",
    features: [
      "API-first fraud decision endpoints",
      "KYC workflow and identity verification checks",
      "Dynamic policy engine for growth stages",
      "Partner and wallet abuse prevention",
    ],
  },
  {
    code: "SHOP",
    icon: "shop",
    name: "E-commerce",
    features: [
      "Checkout fraud scoring and step-up rules",
      "Promo abuse and reseller pattern detection",
      "Bot traffic and account creation filtering",
      "Refund and return fraud analytics",
    ],
  },
  {
    code: "INV",
    icon: "inv",
    name: "Investment Firms",
    features: [
      "High-risk transaction surveillance",
      "Portfolio movement anomaly detection",
      "Insider activity pattern flagging",
      "Enhanced due diligence case workflows",
    ],
  },
];

const projectBusinessScopes = [
  {
    icon: "software",
    name: "Software House",
    description:
      "Custom software development, modernization, and system integration for enterprise workflows.",
  },
  {
    icon: "shield",
    name: "FDS",
    description:
      "Fraud Detection System implementation for real-time monitoring, risk scoring, and alert management.",
  },
  {
    icon: "onboarding",
    name: "Onboarding",
    description:
      "Digital onboarding flows with identity checks, document validation, and approval automation.",
  },
  {
    icon: "ai",
    name: "AI (WScope)",
    description:
      "AI-driven use cases for prediction, anomaly detection, intelligent routing, and process optimization.",
  },
  {
    icon: "search",
    name: "Desk Collection And Tracing Tools",
    description:
      "Collection and tracing toolkit to improve recoveries, prioritize cases, and track activity outcomes.",
  },
  {
    icon: "sales",
    name: "Sales Agent",
    description:
      "Sales agent platform to support acquisition, lead handling, and performance visibility in one place.",
  },
  {
    icon: "consulting",
    name: "Consulting",
    description:
      "Strategic consulting for fraud governance, operational design, and scalable risk program setup.",
  },
  {
    icon: "training",
    name: "Training",
    description:
      "Hands-on training programs for risk analysts, operations teams, and business stakeholders.",
  },
  {
    icon: "outsourcing",
    name: "Outsourcing",
    description:
      "Managed services to support fraud operations, monitoring, and investigation capacity at scale.",
  },
];

function ScopeIcon({ type }) {
  const icons = {
    software: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M7 9h10M7 13h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3l7 3v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" stroke="currentColor" strokeWidth="2" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    onboarding: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M9 8h6M9 12h6M9 16h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    ai: (
      <>
        <path d="M9 9h6v6H9V9z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    search: (
      <>
        <circle cx="10" cy="10" r="5" stroke="currentColor" strokeWidth="2" />
        <path d="M14 14l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    sales: (
      <>
        <path d="M4 18h16M7 15V9M12 15V6M17 15v-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    consulting: (
      <>
        <path d="M4 18l5-5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 9h3v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    training: (
      <>
        <path d="M3 7l9-4 9 4-9 4-9-4zM7 10v5c0 2.2 2.2 4 5 4s5-1.8 5-4v-5" stroke="currentColor" strokeWidth="2" />
      </>
    ),
    outsourcing: (
      <>
        <circle cx="8" cy="9" r="3" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="9" r="3" stroke="currentColor" strokeWidth="2" />
        <path d="M3 20c0-2.8 2.2-5 5-5s5 2.2 5 5M11 20c0-2.2 2-4 5-4s5 1.8 5 4" stroke="currentColor" strokeWidth="2" />
      </>
    ),
  };

  return <svg viewBox="0 0 24 24">{icons[type]}</svg>;
}

function IndustryIcon({ type }) {
  const icons = {
    bank: (
      <path
        d="M3 10h18M5 10v7M9 10v7M15 10v7M19 10v7M3 17h18M12 4l9 4H3l9-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    pay: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M3 10h18M7 14h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    digi: (
      <>
        <rect x="8" y="3" width="8" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M11 6h2M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    fin: (
      <path
        d="M4 18h16M7 15V9M12 15V6M17 15v-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    shop: (
      <>
        <path d="M6 9l1-4h10l1 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="5" y="9" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M10 13h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    inv: (
      <path
        d="M4 18l5-5 3 3 6-7M15 9h3v3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[type]}
    </svg>
  );
}

function Solutions() {
  return (
    <div className="solutions-page">
      <div className="container">
        <div className="page-header">
          <h1>Comprehensive Solution</h1>
          <p>
            One unified fraud prevention platform with industry-specific controls
            and essential services included for every business.
          </p>
        </div>

        <section className="comprehensive-section">
          <div className="comprehensive-grid">
            <article className="solution-block">
              <h2>Core Platform Capabilities</h2>
              <ul className="feature-list">
                {coreCapabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="solution-block basic-block">
              <h2>Basic Services For All Industries</h2>
              <ul className="feature-list">
                {basicServices.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="industries-section">
          <h2>Industry Service Packages</h2>
          <p className="industries-subtitle">
            Each industry package includes all basic services plus tailored fraud
            controls for sector-specific risks.
          </p>

          <div className="industries-grid">
            {industryPackages.map((industry) => (
              <article key={industry.code} className="industry-item">
                <div className="industry-head">
                  <div className="industry-title-block">
                    <h4>{industry.name}</h4>
                  </div>
                  <div className="industry-icon">
                    <IndustryIcon type={industry.icon} />
                  </div>
                </div>
                <ul className="industry-features">
                  {industry.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="project-business-section">
          <h2>Project Business Scope</h2>
          <p className="project-business-subtitle">
            End-to-end capability coverage across technology, operations, and
            business enablement.
          </p>

          <div className="project-business-grid">
            {projectBusinessScopes.map((scope) => (
              <article key={scope.name} className="project-business-card">
                <div className="scope-icon">
                  <ScopeIcon type={scope.icon} />
                </div>
                <div className="scope-content">
                  <h4>{scope.name}</h4>
                  <p>{scope.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Solutions;
