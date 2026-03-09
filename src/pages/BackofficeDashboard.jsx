import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Backoffice.css";

const configuredBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const LOCAL_REQUESTS_KEY = "backoffice_local_requests";

function computeLocalStats(items) {
  const total = items.length;
  const byStatus = items.reduce(
    (acc, item) => {
      const key = item.status || "new";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    { new: 0, "in-review": 0, contacted: 0, closed: 0 },
  );

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const thisMonth = items.filter(
    (item) => new Date(item.createdAt).getTime() >= monthStart,
  ).length;

  return { total, thisMonth, byStatus };
}

function BackofficeDashboard() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [adminNotesDraft, setAdminNotesDraft] = useState({});

  const token = localStorage.getItem("backoffice_token");
  const userEmail = localStorage.getItem("backoffice_email") || "Backoffice User";
  const savedBase = localStorage.getItem("backoffice_api_base");
  const isLocalMode = token?.startsWith("local-") || savedBase === "local";

  const apiBaseCandidates = useMemo(
    () => Array.from(
      new Set([savedBase || "", configuredBase, "", "http://localhost:5000"]),
    ),
    [savedBase],
  );

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
    }),
    [token],
  );

  const fetchData = useCallback(async () => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      let loaded = false;
      for (const base of apiBaseCandidates) {
        const normalizedBase = base || "";
        try {
          const [statsResponse, requestsResponse] = await Promise.all([
            axios.get(`${normalizedBase}/api/backoffice/stats`, { headers: authHeaders }),
            axios.get(`${normalizedBase}/api/backoffice/requests`, { headers: authHeaders }),
          ]);

          localStorage.setItem("backoffice_api_base", normalizedBase);
          setStats(statsResponse.data);
          setRequests(requestsResponse.data);
          loaded = true;
          break;
        } catch (error) {
          if (error.response?.status === 401) {
            throw error;
          }
        }
      }

      if (!loaded) {
        if (isLocalMode) {
          const localItems = JSON.parse(
            localStorage.getItem(LOCAL_REQUESTS_KEY) || "[]",
          );
          setRequests(localItems);
          setStats(computeLocalStats(localItems));
        } else {
          throw new Error("Failed to fetch dashboard from all API endpoints.");
        }
      }
    } catch (error) {
      const status = error.response?.status;
      if (status === 401) {
        localStorage.removeItem("backoffice_token");
        localStorage.removeItem("backoffice_email");
        localStorage.removeItem("backoffice_expires_at");
        navigate("/login", { replace: true });
      } else {
        setErrorMessage("Failed to load dashboard data. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, [apiBaseCandidates, authHeaders, isLocalMode, navigate, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredRequests = requests.filter((item) => {
    if (statusFilter === "all") {
      return true;
    }
    return item.status === statusFilter;
  });

  useEffect(() => {
    const drafts = {};
    requests.forEach((item) => {
      drafts[item.id] = item.adminNotes || "";
    });
    setAdminNotesDraft(drafts);
  }, [requests]);

  const statusChartData = useMemo(() => {
    const counts = filteredRequests.reduce(
      (acc, item) => {
        const key = item.status || "new";
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      },
      { new: 0, "in-review": 0, contacted: 0, closed: 0 },
    );

    return [
      { key: "new", label: "New", value: counts.new || 0 },
      { key: "in-review", label: "In Review", value: counts["in-review"] || 0 },
      { key: "contacted", label: "Contacted", value: counts.contacted || 0 },
      { key: "closed", label: "Closed", value: counts.closed || 0 },
    ];
  }, [filteredRequests]);

  const industryChartData = useMemo(() => {
    const counts = filteredRequests.reduce((acc, item) => {
      const key = item.industry || "unknown";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [filteredRequests]);

  const exportToCsv = () => {
    if (!filteredRequests.length) {
      setErrorMessage("No data available to export.");
      return;
    }

    const headers = [
      "Date",
      "Name",
      "Email",
      "Company",
      "Phone",
      "Industry",
      "Company Size",
      "Status",
      "Requester Notes",
      "Admin Notes",
    ];

    const escapeCsv = (value) =>
      `"${String(value ?? "")
        .replaceAll("\"", "\"\"")
        .replaceAll("\n", " ")
        .replaceAll("\r", " ")}"`;

    const rows = filteredRequests.map((item) => [
      new Date(item.createdAt).toISOString(),
      item.name,
      item.email,
      item.company,
      item.phone || "",
      item.industry,
      item.companySize,
      item.status || "new",
      item.notes || item.message || "",
      item.adminNotes || "",
    ]);

    const csvContent = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `demo-requests-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const updateRequest = async (id, payload) => {
    if (isLocalMode) {
      const localItems = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || "[]");
      const updated = localItems.map((item) =>
        item.id === id
          ? { ...item, ...payload, updatedAt: new Date().toISOString() }
          : item,
      );
      localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(updated));
      setRequests(updated);
      setStats(computeLocalStats(updated));
      return;
    }

    const activeBase = localStorage.getItem("backoffice_api_base") || "";
    try {
      await axios.patch(
        `${activeBase}/api/backoffice/requests/${id}/status`,
        payload,
        { headers: authHeaders },
      );
      await fetchData();
    } catch {
      setErrorMessage("Failed to update request status.");
    }
  };

  const handleLogout = async () => {
    if (isLocalMode) {
      localStorage.removeItem("backoffice_token");
      localStorage.removeItem("backoffice_email");
      localStorage.removeItem("backoffice_expires_at");
      navigate("/login", { replace: true });
      return;
    }

    const activeBase = localStorage.getItem("backoffice_api_base") || "";
    try {
      if (token) {
        await axios.post(
          `${activeBase}/api/backoffice/logout`,
          {},
          { headers: authHeaders },
        );
      }
    } catch {
      // ignore logout request errors and clear local session anyway
    } finally {
      localStorage.removeItem("backoffice_token");
      localStorage.removeItem("backoffice_email");
      localStorage.removeItem("backoffice_expires_at");
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="backoffice-dashboard-page">
      <div className="backoffice-dashboard-container">
        <header className="backoffice-header">
          <div>
            <h1>Backoffice Dashboard</h1>
            <p>{userEmail}</p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </header>

        {errorMessage && <div className="backoffice-error">{errorMessage}</div>}

        {stats && (
          <section className="backoffice-metrics">
            <article className="metric-card">
              <h3>Total Requests</h3>
              <p>{stats.total}</p>
            </article>
            <article className="metric-card">
              <h3>This Month</h3>
              <p>{stats.thisMonth}</p>
            </article>
            <article className="metric-card">
              <h3>New</h3>
              <p>{stats.byStatus.new || 0}</p>
            </article>
            <article className="metric-card">
              <h3>In Review</h3>
              <p>{stats.byStatus["in-review"] || 0}</p>
            </article>
          </section>
        )}

        <section className="backoffice-charts">
          <article className="chart-card">
            <h2>Status Distribution</h2>
            <div className="chart-bars">
              {statusChartData.map((item) => {
                const maxValue = Math.max(...statusChartData.map((entry) => entry.value), 1);
                const width = `${(item.value / maxValue) * 100}%`;
                return (
                  <div key={item.key} className="chart-row">
                    <span className="chart-label">{item.label}</span>
                    <div className="chart-track">
                      <div className="chart-fill" style={{ width }}></div>
                    </div>
                    <span className="chart-value">{item.value}</span>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="chart-card">
            <h2>Industry Distribution</h2>
            <div className="chart-bars">
              {industryChartData.length ? (
                industryChartData.map((item) => {
                  const maxValue = Math.max(...industryChartData.map((entry) => entry.value), 1);
                  const width = `${(item.value / maxValue) * 100}%`;
                  return (
                    <div key={item.name} className="chart-row">
                      <span className="chart-label">{item.name}</span>
                      <div className="chart-track">
                        <div className="chart-fill secondary" style={{ width }}></div>
                      </div>
                      <span className="chart-value">{item.value}</span>
                    </div>
                  );
                })
              ) : (
                <p className="backoffice-empty">No industry data yet.</p>
              )}
            </div>
          </article>
        </section>

        <section className="backoffice-table-section">
          <div className="backoffice-table-header">
            <h2>Demo Requests</h2>
            <div className="table-actions">
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="in-review">In Review</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
              <button type="button" className="btn btn-primary export-btn" onClick={exportToCsv}>
                Export CSV
              </button>
            </div>
          </div>

          {loading ? (
            <p className="backoffice-loading">Loading dashboard data...</p>
          ) : (
          <div className="backoffice-table-wrap">
              <table className="backoffice-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Company</th>
                    <th>Email</th>
                    <th>Industry</th>
                    <th>Company Size</th>
                    <th>Requester Notes</th>
                    <th>Status</th>
                    <th>Admin Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map((item) => (
                    <tr key={item.id}>
                      <td>{new Date(item.createdAt).toLocaleDateString("en-US")}</td>
                      <td>{item.name}</td>
                      <td>{item.company}</td>
                      <td>{item.email}</td>
                      <td>{item.industry}</td>
                      <td>{item.companySize}</td>
                      <td className="notes-cell">{item.notes || item.message || "-"}</td>
                      <td>
                        <select
                          className="status-select"
                          value={item.status}
                          onChange={(event) =>
                            updateRequest(item.id, { status: event.target.value })
                          }
                        >
                          <option value="new">New</option>
                          <option value="in-review">In Review</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="admin-notes-cell">
                        <div className="admin-note-editor">
                          <textarea
                            value={adminNotesDraft[item.id] || ""}
                            onChange={(event) =>
                              setAdminNotesDraft((prev) => ({
                                ...prev,
                                [item.id]: event.target.value,
                              }))
                            }
                            placeholder="Admin note..."
                          />
                          <button
                            type="button"
                            className="save-note-btn"
                            onClick={() =>
                              updateRequest(item.id, {
                                adminNotes: adminNotesDraft[item.id] || "",
                              })
                            }
                          >
                            Save
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!filteredRequests.length && (
                <div className="backoffice-empty">No requests found for the selected filter.</div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default BackofficeDashboard;

