
import {
  Activity,
  CheckCircle2,
  Clock3,
  Globe2,
  RefreshCw,
  ShieldCheck,
  TriangleAlert
} from 'lucide-react';

import './Dashboard.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const [monitors, setMonitors] = useState([]);
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    const response = await fetch(
      "http://localhost:8080/api/monitors/history"
    );

    const data = await response.json();
    setHistory(data);
  };

  const fetchMonitors = async () => {
    const res = await fetch(
      "http://localhost:8080/api/monitors"
    );

    const data = await res.json();
    setMonitors(data);
  };

  useEffect(() => {
    fetchHistory();
    fetchMonitors();
  }, []);

  console.log(monitors);

  return (
    <main className="dashboard" aria-labelledby="dashboard-title">

      <header className="dashboard__header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1 id="dashboard-title">Dashboard</h1>
          <p className="dashboard__subtitle">
            Real-time status of your websites and APIs
          </p>
        </div>

        <button className="refresh-button" type="button">
          <RefreshCw aria-hidden="true" size={18} />
          Refresh data
        </button>
      </header>

      <section className="dashboard-grid">

        <article className="panel uptime-panel">
          <div className="panel__heading">
            <div>
              <Activity aria-hidden="true" size={20} />
              <h2>Uptime overview</h2>
            </div>
            <span className="period">Last 24 hours</span>
          </div>

          <div
            className="chart"
            role="img"
            aria-label="Uptime stayed between 97 and 100 percent during the last 24 hours"
          >
            <span className="chart__label chart__label--top">100%</span>
            <span className="chart__label chart__label--middle">75%</span>
            <span className="chart__label chart__label--bottom">50%</span>

            <svg viewBox="0 0 720 190" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="uptime-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M0 134 C50 110, 80 105, 125 112 S190 98, 240 115 S300 72, 350 93 S420 76, 470 66 S530 94, 575 75 S645 52, 720 82 V190 H0 Z"
                fill="url(#uptime-fill)"
              />

              <path
                d="M0 134 C50 110, 80 105, 125 112 S190 98, 240 115 S300 72, 350 93 S420 76, 470 66 S530 94, 575 75 S645 52, 720 82"
                fill="none"
                stroke="#22c55e"
                strokeWidth="4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="chart__times" aria-hidden="true">
            <span>12 AM</span>
            <span>4 AM</span>
            <span>8 AM</span>
            <span>12 PM</span>
            <span>4 PM</span>
            <span>8 PM</span>
            <span>Now</span>
          </div>
        </article>

        <article className="panel uptime-score">
          <div className="panel__heading">
            <div>
              <ShieldCheck aria-hidden="true" size={20} />
              <h2>Uptime</h2>
            </div>
          </div>

          <div className="score-ring">
            <div>
              <strong>99.2%</strong>
              <span>+0.1% today</span>
            </div>
          </div>
        </article>

      </section>

      {monitors.map((item) => (
        <div className="monitor-row" role="row" key={item.id}>

          <span className="monitor-name" role="cell">
            <Globe2 aria-hidden="true" size={17} />
            {"Name: " + item.name}
            <br />
            {"URL: " + item.url}
          </span>

          <button
            type="button"
            onClick={() => navigate(`/monitors/${item.id}`)}
          >
            View Details
          </button>

          {/*
          <span role="cell">
            <span className={`status status--${item.result.toLowerCase()}`}>
              {item.result}
            </span>
          </span>

          <span role="cell">{item.responseTime} ms</span>
          <span role="cell">{item.timestamp}</span>
          */}

        </div>
      ))}

    </main>
  );
}

export default Dashboard;
