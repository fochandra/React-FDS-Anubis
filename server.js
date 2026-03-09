import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "data");
const demoRequestFile = path.join(dataDir, "demo-requests.json");

const BACKOFFICE_EMAIL = process.env.BACKOFFICE_EMAIL || "admin@anubis.local";
const BACKOFFICE_PASSWORD = process.env.BACKOFFICE_PASSWORD || "Admin123!";
const SESSION_TTL_MS = 1000 * 60 * 60 * 8;

const sessions = new Map();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

function hasMailConfig() {
  return (
    process.env.EMAIL_USER &&
    process.env.EMAIL_PASS &&
    process.env.EMAIL_USER !== "your-email@gmail.com" &&
    process.env.EMAIL_PASS !== "your-app-password"
  );
}

const transporter = hasMailConfig()
  ? nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  : null;

async function ensureDataStore() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(demoRequestFile);
  } catch {
    await fs.writeFile(demoRequestFile, "[]", "utf-8");
  }
}

async function readDemoRequests() {
  await ensureDataStore();
  const content = await fs.readFile(demoRequestFile, "utf-8");
  try {
    const data = JSON.parse(content);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function writeDemoRequests(data) {
  await ensureDataStore();
  await fs.writeFile(demoRequestFile, JSON.stringify(data, null, 2), "utf-8");
}

function createSession(email) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = Date.now() + SESSION_TTL_MS;
  sessions.set(token, { email, expiresAt });
  return { token, expiresAt };
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!token || !sessions.has(token)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const session = sessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    sessions.delete(token);
    return res.status(401).json({ message: "Session expired" });
  }

  req.user = { email: session.email, token };
  return next();
}

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, company, message } = req.body;

    if (!name || !email || !company || !message) {
      return res.status(400).json({ message: "Please complete all required fields." });
    }

    if (!transporter) {
      return res.status(200).json({ message: "Message received successfully." });
    }

    const mailOptions = {
      from: email,
      to: process.env.EMAIL_USER,
      subject: `Contact Form - ${name} from ${company}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error sending contact message:", error);
    return res.status(500).json({ message: "Failed to send message" });
  }
});

app.post("/api/request-demo", async (req, res) => {
  try {
    const { name, email, company, phone, industry, companySize, notes, message } = req.body;

    if (!name || !email || !company || !industry || !companySize) {
      return res.status(400).json({ message: "Please complete all required fields." });
    }

    const newRequest = {
      id: crypto.randomUUID(),
      name,
      email,
      company,
      phone: phone || "",
      industry,
      companySize,
      notes: notes || message || "",
      adminNotes: "",
      status: "new",
      createdAt: new Date().toISOString(),
    };

    const allRequests = await readDemoRequests();
    allRequests.unshift(newRequest);
    await writeDemoRequests(allRequests);

    if (transporter) {
      const mailOptions = {
        from: email,
        to: process.env.EMAIL_USER,
        subject: `Demo Request - ${name} from ${company}`,
        html: `
          <h3>New Demo Request</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Phone:</strong> ${phone || "-"}</p>
          <p><strong>Industry:</strong> ${industry}</p>
          <p><strong>Company Size:</strong> ${companySize}</p>
          <p><strong>Notes:</strong></p>
          <p>${notes || message || "-"}</p>
        `,
      };

      try {
        await transporter.sendMail(mailOptions);
      } catch (mailError) {
        console.error("Email delivery failed but request was stored:", mailError);
      }
    }

    return res.status(200).json({ message: "Demo request submitted successfully!" });
  } catch (error) {
    console.error("Error submitting demo request:", error);
    return res.status(500).json({ message: "Failed to submit demo request" });
  }
});

app.post("/api/backoffice/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  if (email !== BACKOFFICE_EMAIL || password !== BACKOFFICE_PASSWORD) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const session = createSession(email);
  return res.status(200).json({
    token: session.token,
    expiresAt: session.expiresAt,
    user: { email },
  });
});

app.get("/api/backoffice/me", authMiddleware, (req, res) => {
  return res.status(200).json({ user: { email: req.user.email } });
});

app.get("/api/backoffice/requests", authMiddleware, async (_req, res) => {
  try {
    const requests = await readDemoRequests();
    const sorted = [...requests].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return res.status(200).json(sorted);
  } catch (error) {
    console.error("Error getting requests:", error);
    return res.status(500).json({ message: "Failed to fetch requests." });
  }
});

app.get("/api/backoffice/stats", authMiddleware, async (_req, res) => {
  try {
    const requests = await readDemoRequests();
    const total = requests.length;
    const byStatus = requests.reduce(
      (acc, item) => {
        const key = item.status || "new";
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      },
      { new: 0, "in-review": 0, contacted: 0, closed: 0 },
    );

    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const thisMonth = requests.filter(
      (item) => new Date(item.createdAt).getTime() >= monthStart,
    ).length;

    return res.status(200).json({
      total,
      thisMonth,
      byStatus,
    });
  } catch (error) {
    console.error("Error getting stats:", error);
    return res.status(500).json({ message: "Failed to fetch stats." });
  }
});

app.patch("/api/backoffice/requests/:id/status", authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { status, adminNotes } = req.body;
  const allowedStatuses = ["new", "in-review", "contacted", "closed"];

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid status value." });
  }

  if (typeof adminNotes !== "undefined" && typeof adminNotes !== "string") {
    return res.status(400).json({ message: "adminNotes must be a string." });
  }

  if (typeof status === "undefined" && typeof adminNotes === "undefined") {
    return res.status(400).json({ message: "No update payload provided." });
  }

  try {
    const requests = await readDemoRequests();
    const index = requests.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Request not found." });
    }

    requests[index] = {
      ...requests[index],
      status: status || requests[index].status || "new",
      adminNotes:
        typeof adminNotes === "string" ? adminNotes : (requests[index].adminNotes || ""),
      updatedAt: new Date().toISOString(),
    };

    await writeDemoRequests(requests);
    return res.status(200).json(requests[index]);
  } catch (error) {
    console.error("Error updating request status:", error);
    return res.status(500).json({ message: "Failed to update status." });
  }
});

app.post("/api/backoffice/logout", authMiddleware, (req, res) => {
  sessions.delete(req.user.token);
  return res.status(200).json({ message: "Logged out successfully." });
});

app.get("/api/news", (_req, res) => {
  const news = [
    {
      id: 1,
      title: "Anubis revolutionizes fraud detection in banking",
      date: "2024-03-01",
      excerpt:
        "New AI-powered system reduces false positives by 85% in major banking institutions.",
      content:
        "Anubis has successfully implemented its advanced fraud detection system in several major banks, resulting in an 85% reduction in false positives while maintaining 99.7% accuracy in detecting fraudulent transactions.",
      category: "Banking",
    },
    {
      id: 2,
      title: "Fintech companies adopt Anubis AML intelligence platform",
      date: "2024-02-15",
      excerpt:
        "Leading fintech companies integrate Anubis platform for enhanced compliance and risk management.",
      content:
        "Multiple fintech startups have adopted Anubis's AML intelligence platform, enabling them to achieve full compliance with regulatory requirements while streamlining their operations.",
      category: "Fintech",
    },
    {
      id: 3,
      title: "Anubis expands to international markets",
      date: "2024-02-01",
      excerpt:
        "Global expansion brings Anubis technology to financial institutions worldwide.",
      content:
        "Anubis announces its expansion into international markets, providing cutting-edge fraud detection and AML solutions to financial institutions across Europe and Asia.",
      category: "Expansion",
    },
    {
      id: 4,
      title: "New partnership with leading payment processors",
      date: "2024-01-20",
      excerpt:
        "Strategic partnership enhances real-time transaction monitoring capabilities.",
      content:
        "Anubis partners with major payment processors to integrate real-time transaction monitoring, enabling instant fraud detection and prevention across global payment networks.",
      category: "Partnership",
    },
  ];
  return res.json(news);
});

ensureDataStore()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize server data store:", error);
    process.exit(1);
  });
