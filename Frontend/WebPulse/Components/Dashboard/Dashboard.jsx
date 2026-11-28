import { Activity, CheckCircle2, Clock3, Globe2, RefreshCw, ShieldCheck, TriangleAlert } from 'lucide-react'
import './Dashboard.css'

const monitors = [
  { name: 'google.com', responseTime: '212 ms', checkedAt: '12:15 PM', status: 'Online' },
  { name: 'github.com', responseTime: '180 ms', checkedAt: '12:15 PM', status: 'Online' },
  { name: 'openai.com', responseTime: '245 ms', checkedAt: '12:14 PM', status: 'Online' },
  { name: 'example.com', responseTime: '—', checkedAt: '12:13 PM', status: 'Down' },
  { name: 'stackoverflow.com', responseTime: '310 ms', checkedAt: '12:15 PM', status: 'Online' },
]

const metrics = [
  { icon: Globe2, label: 'Total monitors', value: '5', tone: 'blue' },
  { icon: CheckCircle2, label: 'Online', value: '4', tone: 'green' },
  { icon: TriangleAlert, label: 'Down', value: '1', tone: 'red' },
  { icon: Clock3, label: 'Avg. response', value: '298 ms', tone: 'purple' },
]

function Dashboard() {
  return (
    <main className="dashboard" aria-labelledby="dashboard-title">
      <header className="dashboard__header"><div><p className="eyebrow">Overview</p><h1 id="dashboard-title">Dashboard</h1><p className="dashboard__subtitle">Real-time status of your websites and APIs</p></div><button className="refresh-button" type="button"><RefreshCw aria-hidden="true" size={18} />Refresh data</button></header>
      <section className="metric-grid" aria-label="Monitor summary">{metrics.map(({ icon: Icon, label, value, tone }) => <article className={`metric-card metric-card--${tone}`} key={label}><Icon aria-hidden="true" size={28} /><div><strong>{value}</strong><span>{label}</span></div></article>)}</section>
      <section className="dashboard-grid">
        <article className="panel uptime-panel"><div className="panel__heading"><div><Activity aria-hidden="true" size={20} /><h2>Uptime overview</h2></div><span className="period">Last 24 hours</span></div><div className="chart" role="img" aria-label="Uptime stayed between 97 and 100 percent during the last 24 hours"><span className="chart__label chart__label--top">100%</span><span className="chart__label chart__label--middle">75%</span><span className="chart__label chart__label--bottom">50%</span><svg viewBox="0 0 720 190" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="uptime-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" /><stop offset="100%" stopColor="#22c55e" stopOpacity="0" /></linearGradient></defs><path d="M0 134 C50 110, 80 105, 125 112 S190 98, 240 115 S300 72, 350 93 S420 76, 470 66 S530 94, 575 75 S645 52, 720 82 V190 H0 Z" fill="url(#uptime-fill)" /><path d="M0 134 C50 110, 80 105, 125 112 S190 98, 240 115 S300 72, 350 93 S420 76, 470 66 S530 94, 575 75 S645 52, 720 82" fill="none" stroke="#22c55e" strokeWidth="4" vectorEffect="non-scaling-stroke" /></svg></div><div className="chart__times" aria-hidden="true"><span>12 AM</span><span>4 AM</span><span>8 AM</span><span>12 PM</span><span>4 PM</span><span>8 PM</span><span>Now</span></div></article>
        <article className="panel uptime-score"><div className="panel__heading"><div><ShieldCheck aria-hidden="true" size={20} /><h2>Uptime</h2></div></div><div className="score-ring"><div><strong>99.2%</strong><span>+0.1% today</span></div></div></article>
      </section>
      <section className="panel monitor-panel" aria-labelledby="monitor-list-title"><div className="panel__heading"><div><Globe2 aria-hidden="true" size={20} /><h2 id="monitor-list-title">Monitored websites</h2></div><span className="monitor-count">5 monitors</span></div><div className="monitor-table" role="table" aria-label="Monitored websites"><div className="monitor-row monitor-row--header" role="row"><span role="columnheader">Website</span><span role="columnheader">Status</span><span role="columnheader">Response time</span><span role="columnheader">Last checked</span></div>{monitors.map((monitor) => <div className="monitor-row" role="row" key={monitor.name}><span className="monitor-name" role="cell"><Globe2 aria-hidden="true" size={17} />{monitor.name}</span><span role="cell"><span className={`status status--${monitor.status.toLowerCase()}`}>{monitor.status}</span></span><span role="cell">{monitor.responseTime}</span><span role="cell">{monitor.checkedAt}</span></div>)}</div></section>
    </main>
  )
}

export default Dashboard
