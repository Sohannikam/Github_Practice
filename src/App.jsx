import './App.css'

const activity = [
  { day: 'Mon', height: 42 }, { day: 'Tue', height: 68 }, { day: 'Wed', height: 52 },
  { day: 'Thu', height: 84 }, { day: 'Fri', height: 60 }, { day: 'Sat', height: 76 }, { day: 'Sun', height: 48 },
]

const transactions = [
  { initials: 'SL', name: 'Studio Lane', type: 'Design services', date: 'Today, 10:42 AM', amount: '+$2,450.00', tone: 'violet' },
  { initials: 'NP', name: 'Northstar Press', type: 'Print & materials', date: 'Today, 9:18 AM', amount: '+$1,280.00', tone: 'peach' },
  { initials: 'WF', name: 'Wellspring Foods', type: 'Subscription', date: 'Yesterday', amount: '+$860.00', tone: 'green' },
  { initials: 'MC', name: 'Marlow Creative', type: 'Consulting', date: 'Oct 22, 2024', amount: '+$540.00', tone: 'blue' },
]

function Icon({ name, size = 19 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2.5"/><path d="M3 9h18M16 14h2"/><path d="M6 5V3h11"/></>,
    users: <><path d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20"/><circle cx="10" cy="7.5" r="3.5"/><path d="M16 4.3a3.5 3.5 0 0 1 0 6.7m4 9v-1.5a4 4 0 0 0-3-3.87"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1.9-1.5 2.6-1.4-.5a7.9 7.9 0 0 1-1.7 1l-.3 1.5h-3l-.3-1.5a7.9 7.9 0 0 1-1.7-1l-1.4.5-1.5-2.6 1.1-.9a7 7 0 0 1 0-2l-1.1-.9 1.5-2.6 1.4.5a7.9 7.9 0 0 1 1.7-1l.3-1.5h3l.3 1.5a7.9 7.9 0 0 1 1.7 1l1.4-.5 1.5 2.6-1.1.9a7 7 0 0 1 0 2Z"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    arrow: <><path d="M7 17 17 7M8 7h9v9"/></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function App() {
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#overview"><span className="brand-mark">m</span><span>morrow<span className="brand-dot">.</span></span></a>
      <div className="workspace"><div className="workspace-icon">W</div><div><strong>Workspace</strong><small>Personal account</small></div><span className="chevrons">⌃<br/>⌄</span></div>
      <div className="nav-label">MENU</div>
      <nav className="nav-list" aria-label="Main navigation">
        <a className="nav-item selected" href="#overview"><Icon name="grid"/>Overview</a>
        <a className="nav-item" href="#analytics"><Icon name="chart"/>Analytics</a>
        <a className="nav-item" href="#transactions"><Icon name="wallet"/>Transactions<span className="nav-count">8</span></a>
        <a className="nav-item" href="#customers"><Icon name="users"/>Customers</a>
      </nav>
      <div className="nav-label tools-label">PREFERENCES</div>
      <nav className="nav-list"><a className="nav-item" href="#settings"><Icon name="settings"/>Settings</a></nav>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-spark">✳</span><strong>Need a hand?</strong><p>Our team is here to help you out.</p><a href="mailto:hello@morrow.example">Visit help center <span>↗</span></a></div><div className="profile"><div className="avatar">JD</div><div><strong>Jamie Doe</strong><small>jamie@example.com</small></div><span className="profile-dots">•••</span></div></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Pages <span>/</span> <strong>Overview</strong></div><div className="top-actions"><button className="icon-button" aria-label="Search"><Icon name="search"/></button><button className="icon-button notification" aria-label="Notifications"><Icon name="bell"/><i/></button><div className="top-avatar">JD</div></div></header>
      <section className="dashboard-content">
        <div className="welcome-row"><div><div className="eyebrow">MONDAY, OCTOBER 28, 2024</div><h1>Good morning, Jamie <span className="wave">✳</span></h1><p className="welcome-copy">Here’s what’s happening with your business today.</p></div><button className="date-button"><span>▦</span> Last 7 days <span className="down-arrow">⌄</span></button></div>

        <section className="metrics-grid" aria-label="Business summary">
          <article className="metric-card"><div className="metric-heading"><span>Total revenue</span><span className="metric-icon purple"><Icon name="wallet" size={17}/></span></div><div className="metric-value">$24,680<span className="cents">.50</span></div><div className="metric-foot"><span className="change-pill"><Icon name="arrow" size={13}/> 12.8%</span><span>vs. last week</span></div><div className="mini-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
          <article className="metric-card"><div className="metric-heading"><span>Orders</span><span className="metric-icon orange">↗</span></div><div className="metric-value">1,284</div><div className="metric-foot"><span className="change-pill"><Icon name="arrow" size={13}/> 8.2%</span><span>vs. last week</span></div><div className="mini-bars orange-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
          <article className="metric-card"><div className="metric-heading"><span>Active customers</span><span className="metric-icon green">♙</span></div><div className="metric-value">892</div><div className="metric-foot"><span className="change-pill"><Icon name="arrow" size={13}/> 5.4%</span><span>vs. last week</span></div><div className="mini-bars green-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
          <article className="metric-card"><div className="metric-heading"><span>Avg. order value</span><span className="metric-icon blue">◉</span></div><div className="metric-value">$86<span className="cents">.40</span></div><div className="metric-foot"><span className="change-pill"><Icon name="arrow" size={13}/> 2.1%</span><span>vs. last week</span></div><div className="mini-bars blue-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
        </section>

        <section className="lower-grid">
          <article className="panel activity-panel" id="analytics"><div className="panel-heading"><div><h2>Revenue overview</h2><p>A look at how your business is doing</p></div><button className="more-button" aria-label="More revenue options">•••</button></div><div className="chart-summary"><strong>$8,549.20</strong><span className="change-pill"><Icon name="arrow" size={13}/> 12.8%</span><span className="chart-compare">compared to $7,580.00 last week</span></div><div className="chart" role="img" aria-label="Revenue chart showing daily revenue from Monday through Sunday"><div className="chart-y"><span>$3k</span><span>$2k</span><span>$1k</span><span>$0</span></div><div className="chart-plot"><div className="chart-guides"><i/><i/><i/><i/></div><svg className="chart-line" viewBox="0 0 700 180" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7355df" stopOpacity=".18"/><stop offset="100%" stopColor="#7355df" stopOpacity="0"/></linearGradient></defs><path className="area-path" d="M0 136 C35 128 49 103 88 110 S145 143 176 115 S230 68 264 83 S318 128 351 94 S409 42 440 64 S490 99 527 69 S575 88 614 50 S665 35 700 22 V180 H0Z"/><path className="line-path" d="M0 136 C35 128 49 103 88 110 S145 143 176 115 S230 68 264 83 S318 128 351 94 S409 42 440 64 S490 99 527 69 S575 88 614 50 S665 35 700 22"/><circle cx="614" cy="50" r="5"/></svg><div className="chart-x">{activity.map((item) => <span key={item.day}>{item.day}</span>)}</div></div></div><div className="chart-legend"><span><i/>This week</span><span><i/>Last week</span></div></article>

          <article className="panel source-panel"><div className="panel-heading"><div><h2>Sales by channel</h2><p>Where your orders come from</p></div><button className="more-button" aria-label="More sales options">•••</button></div><div className="donut-wrap"><div className="donut"><div className="donut-center"><strong>1,284</strong><span>total orders</span></div></div></div><div className="source-list"><div><span className="source-name"><i className="dot dot-purple"/>Online store</span><strong>56% <small>719</small></strong></div><div><span className="source-name"><i className="dot dot-orange"/>Social media</span><strong>28% <small>360</small></strong></div><div><span className="source-name"><i className="dot dot-gray"/>Marketplace</span><strong>16% <small>205</small></strong></div></div></article>
        </section>

        <section className="panel transactions-panel" id="transactions"><div className="panel-heading transactions-heading"><div><h2>Recent transactions</h2><p>You’ve received 18 payments this week</p></div><a href="#transactions" className="view-all">View all transactions <span>↗</span></a></div><div className="table-scroll"><table><thead><tr><th>NAME</th><th>DATE</th><th>STATUS</th><th className="amount-heading">AMOUNT</th><th/></tr></thead><tbody>{transactions.map((transaction) => <tr key={transaction.name}><td><div className="transaction-person"><span className={`company-avatar ${transaction.tone}`}>{transaction.initials}</span><span><strong>{transaction.name}</strong><small>{transaction.type}</small></span></div></td><td className="date-cell">{transaction.date}</td><td><span className="status"><i/>Completed</span></td><td className="amount-cell">{transaction.amount}</td><td className="row-more">•••</td></tr>)}</tbody></table></div></section>
        <footer className="page-footer">© 2024 Morrow Finance <span>Made for your next big thing ✳</span></footer>
      </section>
    </main>
  </div>
}

export default App
