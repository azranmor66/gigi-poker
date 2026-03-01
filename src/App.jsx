import { useState, useEffect } from "react";

const initialPlayers = [
  { id: 1, name: "יוסי כהן", phone: "050-1234567", balance: 500, totalDeposits: 2000, totalWithdrawals: 1500, joinDate: "2024-01-15", status: "active" },
  { id: 2, name: "מאיר לוי", phone: "052-2345678", balance: -200, totalDeposits: 1500, totalWithdrawals: 1700, joinDate: "2024-02-10", status: "active" },
  { id: 3, name: "דני אברהם", phone: "054-3456789", balance: 1200, totalDeposits: 3000, totalWithdrawals: 1800, joinDate: "2024-01-20", status: "active" },
  { id: 4, name: "רוני גל", phone: "058-4567890", balance: 0, totalDeposits: 800, totalWithdrawals: 800, joinDate: "2024-03-05", status: "active" },
];

const initialTransactions = [
  { id: 1, playerId: 1, playerName: "יוסי כהן", type: "deposit", amount: 500, date: "2024-12-01", method: "bit", note: "הפקדה חודשית", status: "confirmed" },
  { id: 2, playerId: 2, playerName: "מאיר לוי", type: "withdrawal", amount: 200, date: "2024-12-02", method: "cash", note: "משיכה", status: "confirmed" },
  { id: 3, playerId: 3, playerName: "דני אברהם", type: "deposit", amount: 1000, date: "2024-12-03", method: "paybox", note: "", status: "confirmed" },
  { id: 4, playerId: 1, playerName: "יוסי כהן", type: "deposit", amount: 300, date: "2024-12-05", method: "bit", note: "טופאפ", status: "pending" },
];

const initialGames = [
  { id: 1, date: "2024-12-10", type: "cash", players: [1, 2, 3], buyIn: 200, status: "completed", totalPot: 600 },
  { id: 2, date: "2024-12-15", type: "tournament", players: [1, 3, 4], buyIn: 150, status: "completed", totalPot: 450 },
  { id: 3, date: "2024-12-20", type: "cash", players: [1, 2, 3, 4], buyIn: 300, status: "upcoming", totalPot: 0 },
];

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=IBM+Plex+Mono:wght@300;400;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #0a0a0a;
    --surface: #111111;
    --surface2: #1a1a1a;
    --border: #2a2a2a;
    --gold: #c9a84c;
    --gold-light: #e8c97a;
    --green: #1a6b3a;
    --green-felt: #155a30;
    --red: #c0392b;
    --text: #e8e0d0;
    --text-muted: #888;
    --positive: #27ae60;
    --negative: #e74c3c;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'IBM Plex Mono', monospace;
    min-height: 100vh;
    direction: rtl;
  }

  .app {
    display: flex;
    min-height: 100vh;
  }

  /* SIDEBAR */
  .sidebar {
    width: 240px;
    background: var(--surface);
    border-left: 1px solid var(--border);
    padding: 0;
    display: flex;
    flex-direction: column;
    position: fixed;
    height: 100vh;
    right: 0;
    z-index: 100;
  }

  .logo {
    padding: 28px 20px;
    border-bottom: 1px solid var(--border);
    background: linear-gradient(135deg, #1a1000 0%, #0a0a0a 100%);
  }

  .logo-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 900;
    color: var(--gold);
    letter-spacing: 1px;
  }

  .logo-sub {
    font-size: 10px;
    color: var(--text-muted);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: 4px;
  }

  .nav {
    padding: 16px 0;
    flex: 1;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    cursor: pointer;
    color: var(--text-muted);
    font-size: 13px;
    transition: all 0.2s;
    border-right: 3px solid transparent;
  }

  .nav-item:hover { color: var(--text); background: var(--surface2); }
  .nav-item.active { color: var(--gold); border-right-color: var(--gold); background: rgba(201,168,76,0.05); }
  .nav-icon { font-size: 18px; width: 24px; text-align: center; }

  .sidebar-stats {
    padding: 16px 20px;
    border-top: 1px solid var(--border);
    background: var(--surface2);
  }

  .sidebar-stat {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--text-muted);
    margin-bottom: 6px;
  }

  .sidebar-stat span:last-child { color: var(--gold); }

  /* MAIN */
  .main {
    flex: 1;
    margin-right: 240px;
    padding: 32px;
    min-height: 100vh;
  }

  .page-header {
    margin-bottom: 32px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .page-title {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
    color: var(--text);
  }

  .page-subtitle {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 6px;
    letter-spacing: 1px;
  }

  /* CARDS */
  .cards-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 32px;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 20px;
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), transparent);
  }

  .stat-label { font-size: 10px; color: var(--text-muted); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px; }
  .stat-value { font-family: 'Playfair Display', serif; font-size: 28px; color: var(--gold); font-weight: 700; }
  .stat-sub { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
  .stat-icon { position: absolute; top: 16px; left: 16px; font-size: 20px; opacity: 0.3; }

  /* TABLE */
  .table-container {
    background: var(--surface);
    border: 1px solid var(--border);
    overflow: hidden;
    margin-bottom: 24px;
  }

  .table-header {
    padding: 16px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--surface2);
  }

  .table-title { font-size: 14px; color: var(--gold); letter-spacing: 1px; }

  table { width: 100%; border-collapse: collapse; }
  th {
    padding: 12px 24px;
    text-align: right;
    font-size: 10px;
    color: var(--text-muted);
    letter-spacing: 2px;
    text-transform: uppercase;
    border-bottom: 1px solid var(--border);
    background: var(--surface2);
  }
  td {
    padding: 14px 24px;
    font-size: 13px;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  tr:hover td { background: rgba(201,168,76,0.03); }
  tr:last-child td { border-bottom: none; }

  /* BADGES */
  .badge {
    display: inline-block;
    padding: 3px 10px;
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    border: 1px solid;
  }

  .badge-positive { color: var(--positive); border-color: rgba(39,174,96,0.3); background: rgba(39,174,96,0.08); }
  .badge-negative { color: var(--negative); border-color: rgba(231,76,60,0.3); background: rgba(231,76,60,0.08); }
  .badge-gold { color: var(--gold); border-color: rgba(201,168,76,0.3); background: rgba(201,168,76,0.08); }
  .badge-blue { color: #5b9bd5; border-color: rgba(91,155,213,0.3); background: rgba(91,155,213,0.08); }
  .badge-gray { color: var(--text-muted); border-color: var(--border); background: transparent; }

  .amount-positive { color: var(--positive); font-weight: 600; }
  .amount-negative { color: var(--negative); font-weight: 600; }

  /* BUTTONS */
  .btn {
    padding: 10px 20px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
  }

  .btn-primary {
    background: var(--gold);
    color: #0a0a00;
    font-weight: 600;
  }
  .btn-primary:hover { background: var(--gold-light); }

  .btn-outline {
    background: transparent;
    color: var(--gold);
    border: 1px solid var(--gold);
  }
  .btn-outline:hover { background: rgba(201,168,76,0.1); }

  .btn-sm { padding: 6px 12px; font-size: 11px; }

  .btn-danger {
    background: transparent;
    color: var(--negative);
    border: 1px solid rgba(231,76,60,0.4);
  }
  .btn-danger:hover { background: rgba(231,76,60,0.1); }

  /* MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.8);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(4px);
  }

  .modal {
    background: var(--surface);
    border: 1px solid var(--border);
    width: 480px;
    max-width: 90vw;
    max-height: 90vh;
    overflow-y: auto;
  }

  .modal-top {
    padding: 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--surface2);
  }

  .modal-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    color: var(--gold);
  }

  .modal-close {
    background: none;
    border: none;
    color: var(--text-muted);
    font-size: 20px;
    cursor: pointer;
    line-height: 1;
  }
  .modal-close:hover { color: var(--text); }

  .modal-body { padding: 24px; }

  /* FORMS */
  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 10px; color: var(--text-muted); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }

  .form-input, .form-select {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 10px 14px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 13px;
    outline: none;
    direction: rtl;
  }

  .form-input:focus, .form-select:focus { border-color: var(--gold); }
  .form-select option { background: var(--surface2); }

  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  .modal-footer {
    padding: 20px 24px;
    border-top: 1px solid var(--border);
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    background: var(--surface2);
  }

  /* PAYMENT METHODS */
  .payment-options { display: flex; gap: 10px; margin-top: 4px; }
  .payment-opt {
    flex: 1;
    padding: 10px;
    border: 1px solid var(--border);
    background: var(--surface2);
    color: var(--text-muted);
    cursor: pointer;
    text-align: center;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px;
    transition: all 0.2s;
  }
  .payment-opt.selected { border-color: var(--gold); color: var(--gold); background: rgba(201,168,76,0.08); }
  .payment-opt:hover { border-color: rgba(201,168,76,0.5); color: var(--text); }

  /* ALERTS */
  .alert {
    padding: 12px 16px;
    border-right: 3px solid;
    font-size: 12px;
    margin-bottom: 16px;
  }
  .alert-warning { border-color: #e67e22; background: rgba(230,126,34,0.08); color: #e67e22; }

  /* SEARCH */
  .search-bar {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
    align-items: center;
  }

  .search-input {
    flex: 1;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 10px 14px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 13px;
    outline: none;
    direction: rtl;
  }
  .search-input:focus { border-color: var(--gold); }

  /* PLAYER PROFILE */
  .player-avatar {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, var(--green), var(--green-felt));
    border: 1px solid var(--gold);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 14px;
    color: var(--gold);
    font-weight: 700;
  }

  .player-info { display: flex; align-items: center; gap: 12px; }
  .player-name { font-size: 14px; color: var(--text); }
  .player-phone { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

  /* EMPTY STATE */
  .empty {
    text-align: center;
    padding: 48px;
    color: var(--text-muted);
    font-size: 13px;
  }
  .empty-icon { font-size: 40px; margin-bottom: 12px; opacity: 0.3; }

  /* GRID 2 */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

  /* TABS */
  .tabs { display: flex; gap: 0; margin-bottom: 24px; border-bottom: 1px solid var(--border); }
  .tab {
    padding: 10px 20px;
    font-size: 12px;
    color: var(--text-muted);
    cursor: pointer;
    border-bottom: 2px solid transparent;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: all 0.2s;
  }
  .tab:hover { color: var(--text); }
  .tab.active { color: var(--gold); border-bottom-color: var(--gold); }

  /* GAME CARD */
  .game-card {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 20px 24px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: border-color 0.2s;
  }
  .game-card:hover { border-color: rgba(201,168,76,0.3); }

  .game-info { flex: 1; }
  .game-date { font-size: 12px; color: var(--text-muted); margin-bottom: 4px; }
  .game-type { font-family: 'Playfair Display', serif; font-size: 18px; color: var(--text); }
  .game-players { font-size: 11px; color: var(--text-muted); margin-top: 4px; }

  .game-stats { text-align: center; padding: 0 24px; }
  .game-pot { font-family: 'Playfair Display', serif; font-size: 24px; color: var(--gold); }
  .game-pot-label { font-size: 10px; color: var(--text-muted); letter-spacing: 1px; }

  /* NOTIFICATIONS STYLE PAYMENT LINK */
  .payment-link-box {
    background: var(--surface2);
    border: 1px solid rgba(201,168,76,0.3);
    padding: 16px;
    margin-top: 12px;
  }
  .payment-link-title { font-size: 11px; color: var(--gold); letter-spacing: 2px; margin-bottom: 8px; }
  .payment-link-url {
    font-size: 11px;
    color: var(--text-muted);
    word-break: break-all;
    direction: ltr;
    text-align: left;
  }

  @media (max-width: 900px) {
    .sidebar { display: none; }
    .main { margin-right: 0; padding: 16px; }
    .cards-row { grid-template-columns: 1fr 1fr; }
    .grid-2 { grid-template-columns: 1fr; }
  }
`;

// --- HELPERS ---
const fmt = (n) => `₪${Math.abs(n).toLocaleString()}`;
const initials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2);
const today = () => new Date().toISOString().split("T")[0];

// --- COMPONENTS ---

function Sidebar({ active, setActive, players }) {
  const debtors = players.filter(p => p.balance < 0).length;
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-title">♠ GIGI CLUB</div>
        <div className="logo-sub">Poker Management</div>
      </div>
      <nav className="nav">
        {[
          { id: "dashboard", icon: "◈", label: "דאשבורד" },
          { id: "players", icon: "♟", label: "שחקנים" },
          { id: "transactions", icon: "⇄", label: "תנועות" },
          { id: "games", icon: "♠", label: "משחקים" },
          { id: "payments", icon: "₪", label: "תשלומים" },
        ].map(item => (
          <div key={item.id} className={`nav-item${active === item.id ? " active" : ""}`} onClick={() => setActive(item.id)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>
      <div className="sidebar-stats">
        <div className="sidebar-stat"><span>שחקנים פעילים</span><span>{players.length}</span></div>
        <div className="sidebar-stat"><span>חייבים</span><span style={{ color: debtors > 0 ? "#e74c3c" : "var(--gold)" }}>{debtors}</span></div>
        <div className="sidebar-stat"><span>גרסה</span><span>v1.0</span></div>
      </div>
    </aside>
  );
}

function Dashboard({ players, transactions, games, onNavigate }) {
  const totalBalance = players.reduce((s, p) => s + Math.max(0, p.balance), 0);
  const totalDebt = players.reduce((s, p) => s + Math.abs(Math.min(0, p.balance)), 0);
  const thisMonth = transactions.filter(t => t.date.startsWith("2024-12") && t.type === "deposit").reduce((s, t) => s + t.amount, 0);
  const pendingCount = transactions.filter(t => t.status === "pending").length;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">דאשבורד</div>
          <div className="page-subtitle">סקירה כללית · GIGI CLUB POKER</div>
        </div>
      </div>

      <div className="cards-row">
        <div className="stat-card">
          <div className="stat-icon">♠</div>
          <div className="stat-label">שחקנים רשומים</div>
          <div className="stat-value">{players.length}</div>
          <div className="stat-sub">פעילים עכשיו</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">₪</div>
          <div className="stat-label">יתרות חיוביות</div>
          <div className="stat-value" style={{ color: "#27ae60" }}>{fmt(totalBalance)}</div>
          <div className="stat-sub">סה"כ קרדיט</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚠</div>
          <div className="stat-label">חובות פתוחים</div>
          <div className="stat-value" style={{ color: "#e74c3c" }}>{fmt(totalDebt)}</div>
          <div className="stat-sub">{players.filter(p => p.balance < 0).length} שחקנים חייבים</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">◈</div>
          <div className="stat-label">הפקדות החודש</div>
          <div className="stat-value">{fmt(thisMonth)}</div>
          <div className="stat-sub">{pendingCount} ממתינות לאישור</div>
        </div>
      </div>

      {pendingCount > 0 && (
        <div className="alert alert-warning">
          ⚠ יש {pendingCount} תנועות הממתינות לאישור — <span style={{ textDecoration: "underline", cursor: "pointer" }} onClick={() => onNavigate("transactions")}>לצפייה</span>
        </div>
      )}

      <div className="grid-2">
        <div className="table-container">
          <div className="table-header">
            <span className="table-title">⚑ חייבים</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>שחקן</th>
                <th>חוב</th>
              </tr>
            </thead>
            <tbody>
              {players.filter(p => p.balance < 0).map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="player-info">
                      <div className="player-avatar">{initials(p.name)}</div>
                      <div>
                        <div className="player-name">{p.name}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="amount-negative">{fmt(p.balance)}</span></td>
                </tr>
              ))}
              {players.filter(p => p.balance < 0).length === 0 && (
                <tr><td colSpan={2}><div className="empty"><div className="empty-icon">✓</div>אין חייבים</div></td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-container">
          <div className="table-header">
            <span className="table-title">↺ תנועות אחרונות</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>שחקן</th>
                <th>סכום</th>
                <th>סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(-5).reverse().map(t => (
                <tr key={t.id}>
                  <td style={{ fontSize: 12 }}>{t.playerName}</td>
                  <td>
                    <span className={t.type === "deposit" ? "amount-positive" : "amount-negative"}>
                      {t.type === "deposit" ? "+" : "-"}{fmt(t.amount)}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${t.status === "confirmed" ? "badge-positive" : "badge-gold"}`}>
                      {t.status === "confirmed" ? "אושר" : "ממתין"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Players({ players, setPlayers, transactions, setTransactions }) {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [showTx, setShowTx] = useState(null); // player for transaction
  const [showProfile, setShowProfile] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [txForm, setTxForm] = useState({ type: "deposit", amount: "", method: "bit", note: "" });

  const filtered = players.filter(p => p.name.includes(search) || p.phone.includes(search));

  const addPlayer = () => {
    if (!form.name) return;
    const newP = {
      id: Date.now(), name: form.name, phone: form.phone, balance: 0,
      totalDeposits: 0, totalWithdrawals: 0, joinDate: today(), status: "active"
    };
    setPlayers([...players, newP]);
    setForm({ name: "", phone: "" });
    setShowAdd(false);
  };

  const doTx = () => {
    const amt = parseFloat(txForm.amount);
    if (!amt || !showTx) return;
    const tx = {
      id: Date.now(), playerId: showTx.id, playerName: showTx.name,
      type: txForm.type, amount: amt, date: today(),
      method: txForm.method, note: txForm.note, status: "confirmed"
    };
    setTransactions([...transactions, tx]);
    setPlayers(players.map(p => {
      if (p.id !== showTx.id) return p;
      const delta = txForm.type === "deposit" ? amt : -amt;
      return {
        ...p,
        balance: p.balance + delta,
        totalDeposits: txForm.type === "deposit" ? p.totalDeposits + amt : p.totalDeposits,
        totalWithdrawals: txForm.type === "withdrawal" ? p.totalWithdrawals + amt : p.totalWithdrawals,
      };
    }));
    setTxForm({ type: "deposit", amount: "", method: "bit", note: "" });
    setShowTx(null);
  };

  const playerTxs = showProfile ? transactions.filter(t => t.playerId === showProfile.id) : [];

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">שחקנים</div>
          <div className="page-subtitle">{players.length} שחקנים רשומים</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ הוסף שחקן</button>
      </div>

      <div className="search-bar">
        <input className="search-input" placeholder="חיפוש לפי שם או טלפון..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>שחקן</th>
              <th>יתרה</th>
              <th>סה"כ הפקדות</th>
              <th>סה"כ משיכות</th>
              <th>תאריך הצטרפות</th>
              <th>פעולות</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="player-info">
                    <div className="player-avatar">{initials(p.name)}</div>
                    <div>
                      <div className="player-name">{p.name}</div>
                      <div className="player-phone">{p.phone}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={p.balance >= 0 ? "amount-positive" : "amount-negative"}>
                    {p.balance >= 0 ? "+" : "-"}{fmt(p.balance)}
                  </span>
                </td>
                <td style={{ color: "#27ae60" }}>{fmt(p.totalDeposits)}</td>
                <td style={{ color: "#e74c3c" }}>{fmt(p.totalWithdrawals)}</td>
                <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{p.joinDate}</td>
                <td>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => setShowTx(p)}>תנועה</button>
                    <button className="btn btn-sm" style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--text-muted)", fontSize: 11, padding: "6px 12px", cursor: "pointer" }} onClick={() => setShowProfile(p)}>פרופיל</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD PLAYER MODAL */}
      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-top">
              <span className="modal-title">שחקן חדש</span>
              <button className="modal-close" onClick={() => setShowAdd(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">שם מלא</label>
                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="שם ומשפחה" />
              </div>
              <div className="form-group">
                <label className="form-label">מספר טלפון</label>
                <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="05X-XXXXXXX" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAdd(false)}>ביטול</button>
              <button className="btn btn-primary" onClick={addPlayer}>הוסף שחקן</button>
            </div>
          </div>
        </div>
      )}

      {/* TRANSACTION MODAL */}
      {showTx && (
        <div className="modal-overlay" onClick={() => setShowTx(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-top">
              <span className="modal-title">תנועה עבור {showTx.name}</span>
              <button className="modal-close" onClick={() => setShowTx(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ background: "var(--surface2)", padding: "12px 16px", marginBottom: 20, borderRight: "3px solid var(--gold)" }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>יתרה נוכחית: </span>
                <span className={showTx.balance >= 0 ? "amount-positive" : "amount-negative"} style={{ fontSize: 16 }}>
                  {showTx.balance >= 0 ? "+" : "-"}{fmt(showTx.balance)}
                </span>
              </div>
              <div className="form-group">
                <label className="form-label">סוג תנועה</label>
                <div style={{ display: "flex", gap: 0 }}>
                  {["deposit", "withdrawal"].map(type => (
                    <button key={type}
                      onClick={() => setTxForm({ ...txForm, type })}
                      style={{
                        flex: 1, padding: "10px", border: "1px solid", cursor: "pointer",
                        fontFamily: "var(--font)", fontSize: 13,
                        background: txForm.type === type ? (type === "deposit" ? "rgba(39,174,96,0.15)" : "rgba(231,76,60,0.15)") : "var(--surface2)",
                        color: txForm.type === type ? (type === "deposit" ? "#27ae60" : "#e74c3c") : "var(--text-muted)",
                        borderColor: txForm.type === type ? (type === "deposit" ? "rgba(39,174,96,0.5)" : "rgba(231,76,60,0.5)") : "var(--border)",
                      }}>
                      {type === "deposit" ? "הפקדה ↑" : "משיכה ↓"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">סכום (₪)</label>
                <input className="form-input" type="number" value={txForm.amount} onChange={e => setTxForm({ ...txForm, amount: e.target.value })} placeholder="0" />
              </div>
              <div className="form-group">
                <label className="form-label">אמצעי תשלום</label>
                <div className="payment-options">
                  {["bit", "paybox", "cash", "transfer"].map(m => (
                    <button key={m} className={`payment-opt${txForm.method === m ? " selected" : ""}`} onClick={() => setTxForm({ ...txForm, method: m })}>
                      {m === "bit" ? "💰 Bit" : m === "paybox" ? "📲 Paybox" : m === "cash" ? "💵 מזומן" : "🏦 העברה"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">הערה (אופציונלי)</label>
                <input className="form-input" value={txForm.note} onChange={e => setTxForm({ ...txForm, note: e.target.value })} placeholder="הערה חופשית..." />
              </div>
              {txForm.method === "bit" && (
                <div className="payment-link-box">
                  <div className="payment-link-title">🔗 לינק Bit לשיתוף</div>
                  <div className="payment-link-url">bit.ly/gigipay?player={showTx.id}&amount={txForm.amount || "XXX"}</div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowTx(null)}>ביטול</button>
              <button className="btn btn-primary" onClick={doTx}>אשר תנועה</button>
            </div>
          </div>
        </div>
      )}

      {/* PROFILE MODAL */}
      {showProfile && (
        <div className="modal-overlay" onClick={() => setShowProfile(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-top">
              <span className="modal-title">פרופיל שחקן</span>
              <button className="modal-close" onClick={() => setShowProfile(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24 }}>
                <div className="player-avatar" style={{ width: 56, height: 56, fontSize: 20 }}>{initials(showProfile.name)}</div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text)" }}>{showProfile.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{showProfile.phone} · הצטרף {showProfile.joinDate}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
                {[
                  { label: "יתרה", value: (showProfile.balance >= 0 ? "+" : "-") + fmt(showProfile.balance), color: showProfile.balance >= 0 ? "#27ae60" : "#e74c3c" },
                  { label: "הפקדות", value: fmt(showProfile.totalDeposits), color: "#27ae60" },
                  { label: "משיכות", value: fmt(showProfile.totalWithdrawals), color: "#e74c3c" },
                ].map(s => (
                  <div key={s.label} style={{ background: "var(--surface2)", padding: "12px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: 1 }}>{s.label}</div>
                    <div style={{ fontSize: 18, color: s.color, fontFamily: "'Playfair Display', serif", marginTop: 4 }}>{s.value}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 12, color: "var(--gold)", letterSpacing: 2, marginBottom: 12 }}>היסטוריית תנועות</div>
              <div style={{ maxHeight: 200, overflowY: "auto" }}>
                {playerTxs.length === 0 ? <div className="empty" style={{ padding: 20 }}>אין תנועות</div> : playerTxs.slice().reverse().map(t => (
                  <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
                    <span style={{ color: "var(--text-muted)" }}>{t.date}</span>
                    <span style={{ color: "var(--text-muted)" }}>{t.method}</span>
                    <span className={t.type === "deposit" ? "amount-positive" : "amount-negative"}>
                      {t.type === "deposit" ? "+" : "-"}{fmt(t.amount)}
                    </span>
                    <span className={`badge ${t.status === "confirmed" ? "badge-positive" : "badge-gold"}`}>{t.status === "confirmed" ? "אושר" : "ממתין"}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowProfile(null)}>סגור</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Transactions({ transactions, setTransactions, players }) {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ playerId: "", type: "deposit", amount: "", method: "bit", note: "" });

  const filtered = transactions
    .filter(t => tab === "all" ? true : tab === "pending" ? t.status === "pending" : t.type === tab)
    .filter(t => t.playerName.includes(search));

  const approve = (id) => setTransactions(transactions.map(t => t.id === id ? { ...t, status: "confirmed" } : t));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">תנועות</div>
          <div className="page-subtitle">{transactions.length} תנועות סה"כ</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ תנועה חדשה</button>
      </div>

      <div className="tabs">
        {[["all", "הכל"], ["deposit", "הפקדות"], ["withdrawal", "משיכות"], ["pending", "ממתינות"]].map(([id, label]) => (
          <div key={id} className={`tab${tab === id ? " active" : ""}`} onClick={() => setTab(id)}>
            {label}
            {id === "pending" && transactions.filter(t => t.status === "pending").length > 0 && (
              <span style={{ marginRight: 6, background: "var(--gold)", color: "#0a0a00", borderRadius: "50%", padding: "1px 6px", fontSize: 10 }}>
                {transactions.filter(t => t.status === "pending").length}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="search-bar">
        <input className="search-input" placeholder="חיפוש לפי שם..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>שחקן</th>
              <th>סוג</th>
              <th>סכום</th>
              <th>שיטה</th>
              <th>תאריך</th>
              <th>הערה</th>
              <th>סטטוס</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice().reverse().map(t => (
              <tr key={t.id}>
                <td>{t.playerName}</td>
                <td>
                  <span className={`badge ${t.type === "deposit" ? "badge-positive" : "badge-negative"}`}>
                    {t.type === "deposit" ? "הפקדה" : "משיכה"}
                  </span>
                </td>
                <td>
                  <span className={t.type === "deposit" ? "amount-positive" : "amount-negative"}>
                    {t.type === "deposit" ? "+" : "-"}{fmt(t.amount)}
                  </span>
                </td>
                <td style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase" }}>{t.method}</td>
                <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{t.date}</td>
                <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{t.note || "—"}</td>
                <td>
                  <span className={`badge ${t.status === "confirmed" ? "badge-positive" : "badge-gold"}`}>
                    {t.status === "confirmed" ? "אושר" : "ממתין"}
                  </span>
                </td>
                <td>
                  {t.status === "pending" && (
                    <button className="btn btn-outline btn-sm" onClick={() => approve(t.id)}>אשר ✓</button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={8}><div className="empty"><div className="empty-icon">⇄</div>אין תנועות להצגה</div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-top">
              <span className="modal-title">תנועה חדשה</span>
              <button className="modal-close" onClick={() => setShowAdd(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">שחקן</label>
                <select className="form-select" value={form.playerId} onChange={e => setForm({ ...form, playerId: e.target.value })}>
                  <option value="">בחר שחקן</option>
                  {players.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">סוג</label>
                <div style={{ display: "flex", gap: 0 }}>
                  {["deposit", "withdrawal"].map(type => (
                    <button key={type} onClick={() => setForm({ ...form, type })}
                      style={{
                        flex: 1, padding: "10px", border: "1px solid", cursor: "pointer", fontSize: 13,
                        background: form.type === type ? (type === "deposit" ? "rgba(39,174,96,0.15)" : "rgba(231,76,60,0.15)") : "var(--surface2)",
                        color: form.type === type ? (type === "deposit" ? "#27ae60" : "#e74c3c") : "var(--text-muted)",
                        borderColor: form.type === type ? (type === "deposit" ? "rgba(39,174,96,0.5)" : "rgba(231,76,60,0.5)") : "var(--border)",
                      }}>
                      {type === "deposit" ? "הפקדה" : "משיכה"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">סכום (₪)</label>
                <input className="form-input" type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">שיטת תשלום</label>
                <div className="payment-options">
                  {["bit", "paybox", "cash", "transfer"].map(m => (
                    <button key={m} className={`payment-opt${form.method === m ? " selected" : ""}`} onClick={() => setForm({ ...form, method: m })}>
                      {m === "bit" ? "Bit" : m === "paybox" ? "Paybox" : m === "cash" ? "מזומן" : "העברה"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">הערה</label>
                <input className="form-input" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAdd(false)}>ביטול</button>
              <button className="btn btn-primary" onClick={() => {
                if (!form.playerId || !form.amount) return;
                const player = players.find(p => p.id === parseInt(form.playerId));
                const tx = { id: Date.now(), playerId: player.id, playerName: player.name, type: form.type, amount: parseFloat(form.amount), date: today(), method: form.method, note: form.note, status: "pending" };
                setTransactions([...transactions, tx]);
                setForm({ playerId: "", type: "deposit", amount: "", method: "bit", note: "" });
                setShowAdd(false);
              }}>שמור תנועה</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Games({ games, setGames, players }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ date: today(), type: "cash", buyIn: "", selectedPlayers: [] });

  const addGame = () => {
    if (!form.buyIn || form.selectedPlayers.length === 0) return;
    const g = {
      id: Date.now(), date: form.date, type: form.type,
      players: form.selectedPlayers.map(Number),
      buyIn: parseFloat(form.buyIn), status: "upcoming",
      totalPot: parseFloat(form.buyIn) * form.selectedPlayers.length
    };
    setGames([...games, g]);
    setForm({ date: today(), type: "cash", buyIn: "", selectedPlayers: [] });
    setShowAdd(false);
  };

  const togglePlayer = (id) => {
    setForm(f => ({
      ...f,
      selectedPlayers: f.selectedPlayers.includes(String(id))
        ? f.selectedPlayers.filter(p => p !== String(id))
        : [...f.selectedPlayers, String(id)]
    }));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">משחקים</div>
          <div className="page-subtitle">{games.length} משחקים רשומים</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ משחק חדש</button>
      </div>

      <div className="tabs">
        {[["all", "כל המשחקים"]].map(([id, label]) => (
          <div key={id} className="tab active">{label}</div>
        ))}
      </div>

      {games.slice().reverse().map(g => {
        const gamePlayers = players.filter(p => g.players.includes(p.id));
        return (
          <div key={g.id} className="game-card">
            <div className="game-info">
              <div className="game-date">{g.date}</div>
              <div className="game-type">
                {g.type === "cash" ? "♠ Cash Game" : "🏆 טורניר"}
              </div>
              <div className="game-players">
                {gamePlayers.map(p => p.name).join(" · ")}
              </div>
            </div>
            <div className="game-stats">
              <div className="game-pot">{g.totalPot > 0 ? fmt(g.totalPot) : "—"}</div>
              <div className="game-pot-label">סה"כ קופה</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
              <span className={`badge ${g.status === "completed" ? "badge-gray" : g.status === "upcoming" ? "badge-gold" : "badge-positive"}`}>
                {g.status === "completed" ? "הסתיים" : "מתוכנן"}
              </span>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>buy-in: {fmt(g.buyIn)}</span>
            </div>
          </div>
        );
      })}

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-top">
              <span className="modal-title">משחק חדש</span>
              <button className="modal-close" onClick={() => setShowAdd(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">תאריך</label>
                  <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">סוג משחק</label>
                  <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="cash">Cash Game</option>
                    <option value="tournament">טורניר</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Buy-in (₪)</label>
                <input className="form-input" type="number" value={form.buyIn} onChange={e => setForm({ ...form, buyIn: e.target.value })} placeholder="0" />
              </div>
              <div className="form-group">
                <label className="form-label">שחקנים ({form.selectedPlayers.length} נבחרו)</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                  {players.map(p => (
                    <div key={p.id}
                      onClick={() => togglePlayer(p.id)}
                      style={{
                        padding: "6px 12px", border: "1px solid", cursor: "pointer", fontSize: 12, transition: "all 0.2s",
                        background: form.selectedPlayers.includes(String(p.id)) ? "rgba(201,168,76,0.15)" : "var(--surface2)",
                        color: form.selectedPlayers.includes(String(p.id)) ? "var(--gold)" : "var(--text-muted)",
                        borderColor: form.selectedPlayers.includes(String(p.id)) ? "rgba(201,168,76,0.5)" : "var(--border)",
                      }}>
                      {p.name}
                    </div>
                  ))}
                </div>
              </div>
              {form.selectedPlayers.length > 0 && form.buyIn && (
                <div style={{ background: "var(--surface2)", padding: "12px 16px", borderRight: "3px solid var(--gold)", fontSize: 13 }}>
                  קופה צפויה: <span style={{ color: "var(--gold)", fontFamily: "'Playfair Display', serif", fontSize: 18 }}>{fmt(parseFloat(form.buyIn || 0) * form.selectedPlayers.length)}</span>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAdd(false)}>ביטול</button>
              <button className="btn btn-primary" onClick={addGame}>צור משחק</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Payments({ players }) {
  const debtors = players.filter(p => p.balance < 0);

  const copyLink = (playerId, amount) => {
    const link = `https://gigi-poker.club/pay?player=${playerId}&amount=${Math.abs(amount)}`;
    navigator.clipboard?.writeText(link);
    alert("לינק הועתק! שתף עם השחקן");
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">תשלומים</div>
          <div className="page-subtitle">מרכז תשלומים ואינטגרציות</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 32 }}>
        {[
          { name: "Bit", icon: "💰", color: "#e67e22", status: "מחובר", desc: "שלח קישורי תשלום דרך Bit" },
          { name: "Paybox", icon: "📲", color: "#3498db", status: "מחובר", desc: "קבל תשלומים דרך Paybox" },
          { name: "כרטיס אשראי", icon: "💳", color: "var(--text-muted)", status: "בקרוב", desc: "Stripe / PayPal integration" },
          { name: "WhatsApp Bot", icon: "📱", color: "var(--text-muted)", status: "בקרוב", desc: "שלח תזכורות אוטומטיות" },
        ].map(int => (
          <div key={int.name} className="stat-card" style={{ opacity: int.status === "בקרוב" ? 0.5 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{int.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: int.color }}>{int.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{int.desc}</div>
              </div>
              <span className={`badge ${int.status === "מחובר" ? "badge-positive" : "badge-gray"}`}>{int.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="table-container">
        <div className="table-header">
          <span className="table-title">⚑ שחקנים עם חובות — שלח תזכורת</span>
        </div>
        {debtors.length === 0 ? (
          <div className="empty"><div className="empty-icon">✓</div>אין חובות פתוחים</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>שחקן</th>
                <th>חוב</th>
                <th>לינק Bit</th>
                <th>לינק Paybox</th>
                <th>הודעה</th>
              </tr>
            </thead>
            <tbody>
              {debtors.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="player-info">
                      <div className="player-avatar">{initials(p.name)}</div>
                      <div>
                        <div className="player-name">{p.name}</div>
                        <div className="player-phone">{p.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="amount-negative">{fmt(p.balance)}</span></td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => copyLink(p.id, p.balance)}>
                      💰 העתק לינק
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => copyLink(p.id, p.balance)}>
                      📲 העתק לינק
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-sm" style={{ background: "rgba(37,211,102,0.15)", color: "#25d366", border: "1px solid rgba(37,211,102,0.3)", cursor: "pointer", fontSize: 11, padding: "6px 12px" }}
                      onClick={() => {
                        const msg = encodeURIComponent(`היי ${p.name}, יש לך חוב של ${fmt(p.balance)} בקלאב גיגי. לתשלום: https://gigi-poker.club/pay?player=${p.id}`);
                        window.open(`https://wa.me/${p.phone.replace(/-/g, "")}?text=${msg}`);
                      }}>
                      📱 WhatsApp
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [players, setPlayers] = useState(initialPlayers);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [games, setGames] = useState(initialGames);

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <Sidebar active={page} setActive={setPage} players={players} />
        <main className="main">
          {page === "dashboard" && <Dashboard players={players} transactions={transactions} games={games} onNavigate={setPage} />}
          {page === "players" && <Players players={players} setPlayers={setPlayers} transactions={transactions} setTransactions={setTransactions} />}
          {page === "transactions" && <Transactions transactions={transactions} setTransactions={setTransactions} players={players} />}
          {page === "games" && <Games games={games} setGames={setGames} players={players} />}
          {page === "payments" && <Payments players={players} />}
        </main>
      </div>
    </>
  );
}
