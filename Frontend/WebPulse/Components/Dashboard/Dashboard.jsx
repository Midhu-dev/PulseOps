
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import {
  RefreshCw,
  Activity,
  ShieldCheck,
  Clock3,
  AlertTriangle,
  Globe2,
  CalendarDays
} from 'lucide-react';

import './Dashboard.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const [monitors, setMonitors] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedDate, setSelectedDate] = useState(''); 
  const [currentlyDown, setCurrentlyDown] = useState([]);
  
  
  // =====================================
  // FETCH MONITORING HISTORY
  // =====================================

  const fetchHistory = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/monitors/history"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch monitoring history");
      }

      const data = await response.json();
      setHistory(data);

    } catch (error) {
      console.error("History fetch error:", error);
    }
  };

  // =====================================
  // FETCH REGISTERED WEBSITES
  // =====================================

  const fetchMonitors = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/monitors"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch monitors");
      }

      const data = await response.json();
      setMonitors(data);

    } catch (error) {
      console.error("Monitor fetch error:", error);
    }
  };

   // =====================================
  // FETCH CURRENTLY DOWN WEBSITES
  // =====================================


  const fetchCurrentlyDown = async () => {
  try {
    const response = await fetch(
      "http://localhost:8080/api/monitors/currently-down"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch currently down websites");
    }

    const data = await response.json();
    setCurrentlyDown(data);

  } catch (error) {
    console.error("Currently down fetch error:", error);
  }
};

  // =====================================
  // INITIAL DATA FETCH
  // =====================================

  useEffect(() => {
    fetchHistory();
    fetchMonitors();
    fetchCurrentlyDown()
  }, []);

  // =====================================
  // AVAILABLE DATES
  // =====================================

  const availableDates = [
    ...new Set(
      history
        .map(record => record.timestamp?.slice(0, 10))
        .filter(Boolean)
    )
  ].sort();

  // Select latest available date automatically

  useEffect(() => {
    if (!selectedDate && availableDates.length > 0) {
      setSelectedDate(
        availableDates[availableDates.length - 1]
      );
    }
  }, [history, selectedDate]);

  // =====================================
  // DATE FORMATTING
  // =====================================

  // X-axis: Display only time

  const formatChartTime = (value) => {
    return value.slice(11, 16);
  };

  // Tooltip: Display date and time

  const formatTooltipTime = (value) => {
    if (!value) return '';

    return `${value.replace('T', ' ')}`;
  };

  // =====================================
  // FILTER HISTORY BY SELECTED DATE
  // =====================================

  const selectedHistory = history.filter(
    record =>
      record.timestamp &&
      record.timestamp.slice(0, 10) === selectedDate
  );

  // =====================================
  // CHART DATA TRANSFORMATION
  // =====================================

  // STEP 1: Extract unique website URLs

  const uniqueUrls = [
    ...new Set(
      selectedHistory.map(record => record.url)
    )
  ];

  // STEP 2: Group records by date and minute

  const chartRows = new Map();

  selectedHistory.forEach((record) => {

    if (!record.timestamp || !record.url) {
      return;
    }

    const minute = record.timestamp.slice(0, 16);

    let existingRow = chartRows.get(minute);

    // STEP 3: Create a new row if necessary

    if (!existingRow) {

      existingRow = {
        timestamp: minute,
        failures: {}
      };

      uniqueUrls.forEach((url) => {
        existingRow[url] = null;
        existingRow.failures[url] = false;
      });

      chartRows.set(minute, existingRow);
    }

    // STEP 4: Store monitoring result

    if (record.result === "UP") {

      existingRow[record.url] =
        Number(record.responsetime);

      existingRow.failures[record.url] = false;

    } else if (record.result === "DOWN") {

      existingRow[record.url] = null;
      existingRow.failures[record.url] = true;

    }

  });

  // STEP 5: Convert Map into array

  const chartData = Array.from(
    chartRows.values()
  );

  // STEP 6: Sort chronologically

  chartData.sort((a, b) =>
    a.timestamp.localeCompare(b.timestamp)
  );

  // =====================================
  // Y-AXIS CALCULATIONS
  // =====================================

  const responseValues = chartData
    .flatMap(row =>
      uniqueUrls.map(url => row[url])
    )
    .filter(value =>
      typeof value === "number" &&
      Number.isFinite(value)
    );

  const maxResponse = Math.max(
    0,
    ...responseValues
  );

  // Round maximum response time to next 100 ms

  const yAxisMax = Math.max(
    100,
    Math.ceil(maxResponse / 100) * 100
  );

  // Generate five Y-axis labels

  const yAxisTicks = Array.from(
    { length: 5 },
    (_, index) =>
      (yAxisMax / 4) * (4 - index)
  );

  // =====================================
  // CHART WIDTH
  // =====================================

  const chartWidth = Math.max(
    chartData.length * 110,
    800
  );

  // =====================================
  // OVERALL DASHBOARD METRICS
  // =====================================

  // These calculations use ALL history,
  // not only the selected date.

  const uptime = history.filter(
    res => res.result === "UP"
  ).length;

  const total = history.length;

  const percent = total === 0
    ? 0
    : (uptime / total) * 100;

  // Failed checks

  const failedChecks = history.filter(
    res => res.result === "DOWN"
  ).length;

  // Average response time

  const totalResponseTime = history.reduce(
    (sum, res) =>
      sum + (Number(res.responsetime) || 0),
    0
  );

  const averageResponseTime = total === 0
    ? 0
    : totalResponseTime / total;

  // =====================================
  // CHART COLORS
  // =====================================

  const chartColors = [
    "#3b82f6",
    "#22c55e",
    "#f97316",
    "#a855f7",
    "#ef4444",
    "#06b6d4"
  ];


 useEffect(() => {
  const source = new EventSource(
    "http://localhost:8080/api/monitors/events"
  );

  source.onmessage = (event) => {
    const data = JSON.parse(event.data);

    setHistory(prevHistory => [...prevHistory, data]);

    setCurrentlyDown(prev => {
      if (data.result === "DOWN") {
        const existing = prev.filter(
          item => item.url !== data.url
        );

        return [...existing, data];
      }

      if (data.result === "UP") {
        return prev.filter(
          item => item.url !== data.url
        );
      }

      return prev;
    });
  };

  return () => {
    source.close();
  };
}, []);

  // =====================================
  // DASHBOARD UI
  // =====================================

  return (
    <main
      className="dashboard"
      aria-labelledby="dashboard-title"
    >

      {/* DASHBOARD HEADER */}

      <header className="dashboard__header">

        <div>
          <p className="eyebrow">
            Overview
          </p>

          <h1 id="dashboard-title">
            Dashboard
          </h1>

          <p className="dashboard__subtitle">
            Real-time status of your websites and APIs
          </p>
        </div>

        <button
          className="refresh-button"
          type="button"
          onClick={() => {
            fetchHistory();
            fetchMonitors();
            fetchCurrentlyDown();
          }}
        >
          <RefreshCw
            aria-hidden="true"
            size={18}
          />

          Refresh data
        </button>

      </header>

      <section className="dashboard-grid">

        {/* =================================
            RESPONSE TIME CHART
        ================================= */}

        <article className="panel uptime-panel">

          <div className="panel__heading">

            <div>
              <Activity
                aria-hidden="true"
                size={20}
              />

              <h2>
                Response Time Overview
              </h2>
            </div>

            {/* DATE SELECTOR */}

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px"
              }}
            >

              <CalendarDays size={18} />

              <span>Select date:</span>

              <input
                type="date"
                value={selectedDate}
                max={
                  availableDates.length > 0
                    ? availableDates[availableDates.length - 1]
                    : undefined
                }
                onChange={(e) =>
                  setSelectedDate(e.target.value)
                }
                disabled={availableDates.length === 0}
                style={{
                  padding: "7px 10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  cursor: "pointer"
                }}
              />

            </label>

          </div>

          {/* CHART CONTENT */}

          {history.length === 0 ? (

            <p>
              No monitoring history available yet.
            </p>

          ) : chartData.length === 0 ? (

            <p>
              No monitoring history available for {selectedDate}.
            </p>

          ) : (

            <div style={{ width: "100%" }}>

              {/* WEBSITE LEGEND - LEFT ALIGNED */}

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "20px",
                  padding: "12px 10px",
                  justifyContent: "flex-start"
                }}
              >

                {uniqueUrls.map((url, index) => {

                  const website = monitors.find(
                    item => item.url === url
                  );

                  return (

                    <div
                      key={url}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                        fontSize: "14px",
                        minWidth: 0
                      }}
                    >

                      <span
                        style={{
                          width: "10px",
                          height: "10px",
                          minWidth: "10px",
                          borderRadius: "50%",
                          backgroundColor:
                            chartColors[
                              index % chartColors.length
                            ]
                        }}
                      />

                      <span>
                        {website ? website.name : url}
                      </span>

                    </div>

                  );

                })}

              </div>

              {/* FIXED Y-AXIS + SCROLLABLE GRAPH */}

              <div
                style={{
                  display: "flex",
                  width: "100%",
                  height: "380px"
                }}
              >

                {/* FIXED Y-AXIS */}

                <div
                  style={{
                    width: "80px",
                    minWidth: "80px",
                    height: "380px",
                    position: "relative",
                    borderRight: "1px solid #555"
                  }}
                >

                  <div
                    style={{
                      position: "absolute",
                      top: "10px",
                      bottom: "130px",
                      left: 0,
                      right: "8px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      alignItems: "flex-end"
                    }}
                  >

                    {yAxisTicks.map((tick, index) => (

                      <span
                        key={index}
                        style={{
                          fontSize: "11px",
                          color: "#aaa",
                          whiteSpace: "nowrap"
                        }}
                      >
                        {Math.round(tick)} ms
                      </span>

                    ))}

                  </div>

                </div>

                {/* SCROLLABLE GRAPH */}

                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    overflowX: "auto",
                    overflowY: "hidden"
                  }}
                >

                  <div
                    style={{
                      width: `${chartWidth}px`,
                      height: "380px"
                    }}
                  >

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <LineChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 55
                        }}
                      >

                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="timestamp"
                          tickFormatter={formatChartTime}
                          interval={0}
                          angle={-35}
                          textAnchor="end"
                          height={75}
                          tick={{
                            fontSize: 12
                          }}
                        />

                        {/* Y-axis scale shared with fixed labels */}

                        <YAxis
                          hide={true}
                          domain={[0, yAxisMax]}
                          ticks={yAxisTicks}
                          width={0}
                        />

                        <Tooltip
                          labelFormatter={(label) =>
                            `Time: ${formatTooltipTime(label)}`
                          }
                          formatter={(value, name) => [
                            `${value} ms`,
                            name
                          ]}
                        />

                        {/* WEBSITE LINES */}

                        {uniqueUrls.map((url, index) => {

                          const website = monitors.find(
                            item => item.url === url
                          );

                          return (

                            <Line
                              key={url}
                              type="monotone"
                              dataKey={url}
                              name={
                                website
                                  ? website.name
                                  : url
                              }
                              stroke={
                                chartColors[
                                  index % chartColors.length
                                ]
                              }
                              strokeWidth={2}
                              dot={false}
                              connectNulls={false}
                            />

                          );

                        })}

                      </LineChart>

                    </ResponsiveContainer>

                  </div>

                </div>

              </div>

            </div>

          )}

        </article>

        {/* =================================
            OVERALL UPTIME
        ================================= */}

        <article className="panel uptime-score">

          <div className="panel__heading">

            <div>
              <ShieldCheck
                aria-hidden="true"
                size={20}
              />

              <h2>
                Uptime
              </h2>
            </div>

          </div>

          <div className="score-ring">

            <div>
              <strong>
                {percent.toFixed(1)}%
              </strong>
            </div>

          </div>

        </article>

        {/* =================================
            TOTAL CHECKS
        ================================= */}

        <article className="panel">

          <div className="panel__heading">

            <div>
              <Activity
                aria-hidden="true"
                size={20}
              />

              <h2>
                Total Checks
              </h2>
            </div>

          </div>

          <strong>
            {total}
          </strong>

        </article>

        {/* =================================
            AVERAGE RESPONSE TIME
        ================================= */}

        <article className="panel">

          <div className="panel__heading">

            <div>
              <Clock3
                aria-hidden="true"
                size={20}
              />

              <h2>
                Average Response Time
              </h2>
            </div>

          </div>

          <strong>
            {averageResponseTime.toFixed(2)} ms
          </strong>

        </article>

        {/* =================================
            FAILED CHECKS
        ================================= */}

        <article className="panel">

          <div className="panel__heading">

            <div>
              <AlertTriangle
                aria-hidden="true"
                size={20}
              />

              <h2>
                Failed Checks
              </h2>
            </div>

          </div>

          <strong>
            {failedChecks}
          </strong>

        </article>
<article
  className="panel"
  onClick={() => navigate("/currently-down")}
  style={{ cursor: "pointer" }}
>
  <div className="panel__heading">
    <div>
      <AlertTriangle size={20} />
      <h2>Currently Down</h2>
    </div>

    <strong>{currentlyDown.length}</strong>
  </div>

  <p>
    {currentlyDown.length === 0
      ? "All websites are operational."
      : `${currentlyDown.length} websites need attention. Click to view details.`}
  </p>
</article>
      

      {/* =================================
          INDIVIDUAL WEBSITE DETAILS
      ================================= */}

      {monitors.map((item) => {

        const websiteChecks = history.filter(
          res => res.url === item.url
        ).length;

        const websiteUptime = history.filter(
          res =>
            res.url === item.url &&
            res.result === "UP"
        ).length;

        const websiteFailures = history.filter(
          res =>
            res.url === item.url &&
            res.result === "DOWN"
        ).length;

        const websitePercent = websiteChecks === 0
          ? 0
          : (websiteUptime / websiteChecks) * 100;

        const websiteHistory = history.filter(
          res => res.url === item.url
        );

        const websiteTotalResponseTime =
          websiteHistory.reduce(
            (sum, res) =>
              sum + (Number(res.responsetime) || 0),
            0
          );

        const websiteAverageResponseTime =
          websiteChecks === 0
            ? 0
            : websiteTotalResponseTime / websiteChecks;

        return (

          <div
            className="monitor-row"
            role="row"
            key={item.id}
          >

            <span
              className="monitor-name"
              role="cell"
            >

              <Globe2
                aria-hidden="true"
                size={17}
              />

              {"Name: " + item.name}

              <br />

              {"URL: " + item.url}

            </span>

            <span>
              {websiteChecks} checks
            </span>

            <span>
              {websitePercent.toFixed(1)}% uptime
            </span>

            <span>
              {websiteAverageResponseTime.toFixed(2)} ms avg
            </span>

            <span>
              {websiteFailures} failed
            </span>

            <button
              type="button"
              onClick={() =>
                navigate(`/monitors/${item.id}`)
              }
            >
              View Details
            </button>

          </div>

        );
      
      })}
    </section>
    </main>
  )
}    
export default Dashboard;
