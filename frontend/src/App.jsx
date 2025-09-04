import { useState } from "react";

const BACKEND = "http://localhost:5000";

function App() {
  const [url, setUrl] = useState("");
  const [shortLink, setShortLink] = useState("");
  const [expiry, setExpiry] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState(null);

  const handleShorten = async () => {
    if (!url) {
      setError("Enter a URL");
      return;
    }
    try {
      const res = await fetch(`${BACKEND}/shorturls`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, validity: 30 }),
      });
      const data = await res.json();
      if (res.ok) {
        setShortLink(data.shortLink);
        setExpiry(data.expiry);
        setError("");
        setStats(null);
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch {
      setError("Backend not reachable");
    }
  };

  const handleStats = async () => {
    if (!shortLink) return;
    const code = shortLink.split("/").pop();
    const res = await fetch(`${BACKEND}/shorturls/${code}`);
    const data = await res.json();
    if (res.ok) setStats(data);
  };

  const handleReset = () => {
    setUrl("");
    setShortLink("");
    setExpiry("");
    setError("");
    setStats(null);
  };

  return (
    <div style={{ 
      fontFamily: "Arial, sans-serif", 
      backgroundColor: "#f4f6f8", 
      minHeight: "100vh", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center" 
    }}>
      <div style={{ 
        background: "white", 
        padding: "40px", 
        borderRadius: "12px", 
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)", 
        width: "500px",     
        textAlign: "center" 
      }}>
        <h1 style={{ color: "#1976d2", marginBottom: "20px" }}>URL Shortener</h1>

        <input
          type="text"
          placeholder="Enter long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
        <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
          <button
            onClick={handleShorten}
            style={{
              flex: 1,
              padding: "12px 20px",
              background: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Shorten
          </button>
          <button
            onClick={handleReset}
            style={{
              flex: 1,
              padding: "12px 20px",
              background: "#e0e0e0",
              color: "#333",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Reset
          </button>
        </div>

        {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}

        {shortLink && (
          <div style={{ marginTop: "25px", padding: "15px", border: "1px solid #eee", borderRadius: "8px", background: "#fafafa" }}>
            <p>
              <strong>Short URL:</strong>{" "}
              <a href={shortLink} target="_blank" rel="noreferrer" style={{ color: "#1976d2" }}>
                {shortLink}
              </a>
            </p>
            <p><strong>Expiry:</strong> {new Date(expiry).toLocaleString()}</p>
            <button 
              onClick={handleStats} 
              style={{ 
                marginTop: "10px", 
                padding: "10px 15px", 
                background: "#4caf50", 
                color: "white", 
                border: "none", 
                borderRadius: "6px", 
                cursor: "pointer" 
              }}
            >
              View Stats
            </button>
          </div>
        )}

        {stats && (
          <div style={{ marginTop: "30px", textAlign: "left" }}>
            <h3 style={{ color: "#333" }}>Stats</h3>
            <p><strong>Original URL:</strong> {stats.originalUrl}</p>
            <p><strong>Created:</strong> {new Date(stats.createdAt).toLocaleString()}</p>
            <p><strong>Expiry:</strong> {new Date(stats.expiry).toLocaleString()}</p>
           
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
