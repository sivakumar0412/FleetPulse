
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/health")
      .then((response) => {
        setApiStatus(response.data.status);
        setMessage(response.data.application);
      })
      .catch(() => {
        setApiStatus("Disconnected");
        setMessage("Backend connection failed");
      });
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🚚 FleetPulse</h2>
        <span>Fleet Management Platform</span>
      </nav>

      <main className="container">
        <h1>Welcome to FleetPulse</h1>

        <p>
          Real-Time Intelligent Fleet &
          Logistics Management System
        </p>

        <div className="status-card">
          <h3>Backend Connection</h3>

          <h2
            className={
              apiStatus === "healthy"
                ? "connected"
                : "disconnected"
            }
          >
            {apiStatus}
          </h2>

          <p>{message}</p>
        </div>

        <p className="footer">
          FleetPulse | Built with Python and React
        </p>
      </main>
    </div>
  );
}

export default App;
