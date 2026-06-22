import { useState, useRef, useEffect } from "react";

const DEFAULT_ASSETS = [
  { id: 1, symbol: "BTC", name: "Bitcoin", amount: "2.48310000", color: "#F7931A" },
  { id: 2, symbol: "ETH", name: "Ethereum", amount: "18.92500000", color: "#627EEA" },
  { id: 3, symbol: "SOL", name: "Solana", amount: "312.75000000", color: "#9945FF" },
  { id: 4, symbol: "XRP", name: "Ripple", amount: "45,200.00000000", color: "#00AAE4" },
  { id: 5, symbol: "AVAX", name: "Avalanche", amount: "890.50000000", color: "#E84142" },
];

const formatBalance = (val) => {
  const num = parseFloat(val.replace(/,/g, ""));
  if (isNaN(num)) return val;
  return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const GearIcon = ({ size = 18, color = "#00F5FF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00F5FF" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FF4C4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00F5FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function EnormousWallet() {
  const [totalBalance, setTotalBalance] = useState("8,482,319.47");
  const [assets, setAssets] = useState(DEFAULT_ASSETS);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const [editBalance, setEditBalance] = useState("");
  const [editingAssetId, setEditingAssetId] = useState(null);
  const [editAssetAmount, setEditAssetAmount] = useState("");
  const [newSymbol, setNewSymbol] = useState("");
  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [settingsTab, setSettingsTab] = useState("balance");
  const toastRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToastMsg(null), 2800);
  };

  const handleSaveBalance = () => {
    if (editBalance.trim()) {
      setTotalBalance(editBalance.trim());
      setEditBalance("");
      showToast("Balance updated successfully");
    }
  };

  const handleSaveAssetAmount = (id) => {
    setAssets(prev => prev.map(a => a.id === id ? { ...a, amount: editAssetAmount } : a));
    setEditingAssetId(null);
    showToast("Asset amount updated");
  };

  const handleRemoveAsset = (id) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  const handleAddAsset = () => {
    if (!newSymbol.trim() || !newName.trim()) return;
    const colors = ["#F7931A", "#627EEA", "#9945FF", "#00AAE4", "#E84142", "#00C896", "#FF6B35"];
    setAssets(prev => [...prev, {
      id: Date.now(),
      symbol: newSymbol.toUpperCase().trim(),
      name: newName.trim(),
      amount: newAmount.trim() || "0.00000000",
      color: colors[Math.floor(Math.random() * colors.length)],
    }]);
    setNewSymbol(""); setNewName(""); setNewAmount("");
    showToast(`${newSymbol.toUpperCase()} added to portfolio`);
  };

  const styles = {
    root: {
      minHeight: "100vh",
      background: "#080B0F",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
      padding: "0",
    },
    phone: {
      width: "100%",
      maxWidth: "420px",
      minHeight: "100vh",
      background: "#080B0F",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "52px 24px 16px",
      background: "linear-gradient(180deg, rgba(0,245,255,0.04) 0%, transparent 100%)",
      borderBottom: "1px solid rgba(0,245,255,0.08)",
    },
    logo: {
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "#00F5FF",
      opacity: 0.85,
    },
    gearBtn: {
      background: "rgba(0,245,255,0.06)",
      border: "1px solid rgba(0,245,255,0.18)",
      borderRadius: "10px",
      width: "38px",
      height: "38px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    balanceSection: {
      padding: "32px 24px 24px",
      textAlign: "center",
      background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,245,255,0.05) 0%, transparent 70%)",
    },
    balanceLabel: {
      fontSize: "11px",
      fontWeight: "600",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "rgba(0,245,255,0.55)",
      marginBottom: "10px",
    },
    balanceAmount: {
      fontSize: "44px",
      fontWeight: "700",
      color: "#FFFFFF",
      letterSpacing: "-0.02em",
      lineHeight: 1,
      fontVariantNumeric: "tabular-nums",
    },
    balanceCurrency: {
      fontSize: "18px",
      color: "rgba(255,255,255,0.4)",
      fontWeight: "400",
      marginLeft: "6px",
    },
    balanceChange: {
      marginTop: "10px",
      fontSize: "13px",
      color: "#00E896",
      fontWeight: "600",
      letterSpacing: "0.04em",
    },
    sectionLabel: {
      fontSize: "10px",
      fontWeight: "700",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: "rgba(0,245,255,0.4)",
      padding: "0 24px 10px",
    },
    assetList: {
      flex: 1,
      overflowY: "auto",
      padding: "0 16px",
      paddingBottom: "120px",
    },
    assetCard: {
      background: "rgba(255,255,255,0.03)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "16px 18px",
      marginBottom: "10px",
      display: "flex",
      alignItems: "center",
      gap: "14px",
    },
    assetDot: (color) => ({
      width: "40px",
      height: "40px",
      borderRadius: "12px",
      background: `${color}18`,
      border: `1px solid ${color}40`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }),
    assetSymbolBadge: (color) => ({
      fontSize: "11px",
      fontWeight: "800",
      color: color,
      letterSpacing: "0.04em",
    }),
    assetInfo: {
      flex: 1,
      minWidth: 0,
    },
    assetName: {
      fontSize: "12px",
      color: "rgba(255,255,255,0.4)",
      fontWeight: "500",
      marginBottom: "3px",
    },
    assetAmount: {
      fontSize: "16px",
      fontWeight: "700",
      color: "#FFFFFF",
      fontVariantNumeric: "tabular-nums",
      letterSpacing: "-0.01em",
    },
    assetGear: {
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "6px",
      opacity: 0.5,
      transition: "opacity 0.2s",
      flexShrink: 0,
    },
    inlineEdit: {
      display: "flex",
      gap: "8px",
      alignItems: "center",
      width: "100%",
    },
    inlineInput: {
      flex: 1,
      background: "rgba(0,245,255,0.06)",
      border: "1px solid rgba(0,245,255,0.3)",
      borderRadius: "8px",
      padding: "7px 10px",
      color: "#FFFFFF",
      fontSize: "14px",
      fontWeight: "600",
      outline: "none",
      fontVariantNumeric: "tabular-nums",
    },
    checkBtn: {
      background: "rgba(0,245,255,0.1)",
      border: "1px solid rgba(0,245,255,0.3)",
      borderRadius: "8px",
      width: "34px",
      height: "34px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },
    bottomBar: {
      position: "fixed",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "100%",
      maxWidth: "420px",
      padding: "16px 24px 32px",
      background: "linear-gradient(0deg, rgba(8,11,15,1) 60%, rgba(8,11,15,0) 100%)",
      display: "flex",
      gap: "12px",
      zIndex: 10,
    },
    buyBtn: {
      flex: 1,
      padding: "17px",
      background: "linear-gradient(135deg, #00C853, #00E676)",
      border: "none",
      borderRadius: "14px",
      color: "#000",
      fontSize: "15px",
      fontWeight: "800",
      letterSpacing: "0.06em",
      cursor: "pointer",
      textTransform: "uppercase",
      boxShadow: "0 0 20px rgba(0,200,83,0.3)",
    },
    sellBtn: {
      flex: 1,
      padding: "17px",
      background: "linear-gradient(135deg, #D50000, #FF1744)",
      border: "none",
      borderRadius: "14px",
      color: "#FFF",
      fontSize: "15px",
      fontWeight: "800",
      letterSpacing: "0.06em",
      cursor: "pointer",
      textTransform: "uppercase",
      boxShadow: "0 0 20px rgba(213,0,0,0.3)",
    },
    overlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(4px)",
      zIndex: 50,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
    },
    settingsPanel: {
      width: "100%",
      maxWidth: "420px",
      background: "#0D1117",
      border: "1px solid rgba(0,245,255,0.12)",
      borderBottom: "none",
      borderRadius: "24px 24px 0 0",
      padding: "0 0 40px",
      maxHeight: "88vh",
      overflowY: "auto",
    },
    settingsHandle: {
      width: "36px",
      height: "4px",
      background: "rgba(255,255,255,0.15)",
      borderRadius: "2px",
      margin: "12px auto 20px",
    },
    settingsTitle: {
      fontSize: "14px",
      fontWeight: "700",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "#00F5FF",
      padding: "0 24px 16px",
      borderBottom: "1px solid rgba(0,245,255,0.1)",
    },
    tabRow: {
      display: "flex",
      padding: "16px 24px 0",
      gap: "8px",
      marginBottom: "20px",
    },
    tab: (active) => ({
      flex: 1,
      padding: "9px",
      borderRadius: "10px",
      border: active ? "1px solid rgba(0,245,255,0.4)" : "1px solid rgba(255,255,255,0.08)",
      background: active ? "rgba(0,245,255,0.08)" : "transparent",
      color: active ? "#00F5FF" : "rgba(255,255,255,0.4)",
      fontSize: "12px",
      fontWeight: "700",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      cursor: "pointer",
      textAlign: "center",
    }),
    settingsSection: {
      padding: "0 24px",
    },
    fieldLabel: {
      fontSize: "10px",
      fontWeight: "700",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "rgba(0,245,255,0.45)",
      marginBottom: "8px",
    },
    settingsInput: {
      width: "100%",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(0,245,255,0.2)",
      borderRadius: "12px",
      padding: "14px 16px",
      color: "#FFFFFF",
      fontSize: "16px",
      fontWeight: "600",
      outline: "none",
      boxSizing: "border-box",
      fontVariantNumeric: "tabular-nums",
      marginBottom: "12px",
    },
    saveBtn: {
      width: "100%",
      padding: "15px",
      background: "rgba(0,245,255,0.1)",
      border: "1px solid rgba(0,245,255,0.35)",
      borderRadius: "12px",
      color: "#00F5FF",
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      cursor: "pointer",
      marginBottom: "8px",
    },
    assetManageRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 0",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
    },
    assetManageDot: (color) => ({
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      background: color,
      flexShrink: 0,
    }),
    assetManageName: {
      flex: 1,
      fontSize: "14px",
      fontWeight: "600",
      color: "#FFFFFF",
    },
    assetManageSymbol: {
      fontSize: "11px",
      color: "rgba(255,255,255,0.35)",
      fontWeight: "600",
      letterSpacing: "0.08em",
      marginRight: "8px",
    },
    trashBtn: {
      background: "rgba(255,76,76,0.08)",
      border: "1px solid rgba(255,76,76,0.2)",
      borderRadius: "8px",
      width: "32px",
      height: "32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },
    divider: {
      height: "1px",
      background: "rgba(255,255,255,0.06)",
      margin: "20px 24px",
    },
    addLabel: {
      fontSize: "10px",
      fontWeight: "700",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "rgba(0,245,255,0.45)",
      marginBottom: "12px",
    },
    addRow: {
      display: "flex",
      gap: "8px",
      marginBottom: "10px",
    },
    addInput: {
      flex: 1,
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(0,245,255,0.15)",
      borderRadius: "10px",
      padding: "11px 12px",
      color: "#FFFFFF",
      fontSize: "13px",
      fontWeight: "600",
      outline: "none",
    },
    addBtn: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      padding: "11px 16px",
      background: "rgba(0,245,255,0.08)",
      border: "1px solid rgba(0,245,255,0.3)",
      borderRadius: "10px",
      color: "#00F5FF",
      fontSize: "12px",
      fontWeight: "700",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      cursor: "pointer",
      whiteSpace: "nowrap",
      marginTop: "0",
    },
    toast: {
      position: "fixed",
      top: "60px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(0,245,255,0.12)",
      border: "1px solid rgba(0,245,255,0.35)",
      backdropFilter: "blur(16px)",
      borderRadius: "12px",
      padding: "13px 22px",
      color: "#00F5FF",
      fontSize: "13px",
      fontWeight: "600",
      letterSpacing: "0.06em",
      zIndex: 100,
      whiteSpace: "nowrap",
      boxShadow: "0 0 30px rgba(0,245,255,0.15)",
      animation: "fadeIn 0.25s ease",
    },
    scanLine: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "1px",
      background: "linear-gradient(90deg, transparent, rgba(0,245,255,0.15), transparent)",
      animation: "scan 4s linear infinite",
      pointerEvents: "none",
    },
  };

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,245,255,0.2); border-radius: 2px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateX(-50%) translateY(-8px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
        @keyframes scan { 0% { top: 0; } 100% { top: 100%; } }
        button:active { transform: scale(0.97); }
      `}</style>

      <div style={styles.phone}>
        <div style={styles.scanLine} />

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logo}>Enormous Wallet</div>
          <button style={styles.gearBtn} onClick={() => setSettingsOpen(true)}>
            <GearIcon />
          </button>
        </div>

        {/* Balance */}
        <div style={styles.balanceSection}>
          <div style={styles.balanceLabel}>Total Portfolio Balance</div>
          <div style={styles.balanceAmount}>
            <span style={{ fontSize: "24px", color: "rgba(255,255,255,0.5)", fontWeight: "400", marginRight: "4px" }}>$</span>
            {formatBalance(totalBalance)}
            <span style={styles.balanceCurrency}>USD</span>
          </div>
          <div style={styles.balanceChange}>▲ +14.82% · +$1,092,340.18 today</div>
        </div>

        {/* Assets */}
        <div style={styles.sectionLabel}>Holdings</div>
        <div style={styles.assetList}>
          {assets.map(asset => (
            <div key={asset.id} style={styles.assetCard}>
              <div style={styles.assetDot(asset.color)}>
                <span style={styles.assetSymbolBadge(asset.color)}>{asset.symbol.slice(0, 3)}</span>
              </div>
              <div style={styles.assetInfo}>
                <div style={styles.assetName}>{asset.name}</div>
                {editingAssetId === asset.id ? (
                  <div style={styles.inlineEdit}>
                    <input
                      autoFocus
                      style={styles.inlineInput}
                      value={editAssetAmount}
                      onChange={e => setEditAssetAmount(e.target.value)}
                      placeholder="Enter amount..."
                      onKeyDown={e => e.key === "Enter" && handleSaveAssetAmount(asset.id)}
                    />
                    <button style={styles.checkBtn} onClick={() => handleSaveAssetAmount(asset.id)}>
                      <CheckIcon />
                    </button>
                  </div>
                ) : (
                  <div style={styles.assetAmount}>{asset.amount} <span style={{ fontSize: "11px", fontWeight: "600", color: asset.color, opacity: 0.7 }}>{asset.symbol}</span></div>
                )}
              </div>
              {editingAssetId !== asset.id && (
                <button style={styles.assetGear} onClick={() => { setEditingAssetId(asset.id); setEditAssetAmount(asset.amount); }}>
                  <GearIcon size={15} color="rgba(0,245,255,0.6)" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Buttons */}
        <div style={styles.bottomBar}>
          <button style={styles.buyBtn} onClick={() => showToast("✓ Transaction Successful — Buy Order Placed")}>
            Buy
          </button>
          <button style={styles.sellBtn} onClick={() => showToast("✓ Transaction Successful — Sell Order Executed")}>
            Sell Instantly
          </button>
        </div>
      </div>

      {/* Toast */}
      {toastMsg && <div style={styles.toast}>{toastMsg}</div>}

      {/* Settings Overlay */}
      {settingsOpen && (
        <div style={styles.overlay} onClick={e => { if (e.target === e.currentTarget) setSettingsOpen(false); }}>
          <div style={styles.settingsPanel}>
            <div style={styles.settingsHandle} />
            <div style={styles.settingsTitle}>Settings & Customization</div>

            <div style={styles.tabRow}>
              <div style={styles.tab(settingsTab === "balance")} onClick={() => setSettingsTab("balance")}>Balance</div>
              <div style={styles.tab(settingsTab === "assets")} onClick={() => setSettingsTab("assets")}>Assets</div>
            </div>

            {settingsTab === "balance" && (
              <div style={styles.settingsSection}>
                <div style={styles.fieldLabel}>Edit Total Balance (USD)</div>
                <div style={{ marginBottom: "6px", fontSize: "12px", color: "rgba(255,255,255,0.3)", fontWeight: "500" }}>
                  Current: ${formatBalance(totalBalance)}
                </div>
                <input
                  style={styles.settingsInput}
                  type="text"
                  placeholder="e.g. 12,500,000.00"
                  value={editBalance}
                  onChange={e => setEditBalance(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSaveBalance()}
                />
                <button style={styles.saveBtn} onClick={handleSaveBalance}>Save Balance</button>
              </div>
            )}

            {settingsTab === "assets" && (
              <div style={styles.settingsSection}>
                <div style={styles.fieldLabel}>Manage Assets</div>
                {assets.map(asset => (
                  <div key={asset.id} style={styles.assetManageRow}>
                    <div style={styles.assetManageDot(asset.color)} />
                    <div style={styles.assetManageName}>{asset.name}</div>
                    <span style={styles.assetManageSymbol}>{asset.symbol}</span>
                    <button style={styles.trashBtn} onClick={() => handleRemoveAsset(asset.id)}>
                      <TrashIcon />
                    </button>
                  </div>
                ))}

                <div style={styles.divider} />

                <div style={styles.addLabel}>Add New Asset</div>
                <div style={styles.addRow}>
                  <input
                    style={{ ...styles.addInput, maxWidth: "80px" }}
                    placeholder="Symbol"
                    value={newSymbol}
                    onChange={e => setNewSymbol(e.target.value)}
                  />
                  <input
                    style={styles.addInput}
                    placeholder="Name"
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                  />
                </div>
                <div style={{ ...styles.addRow, marginBottom: "14px" }}>
                  <input
                    style={styles.addInput}
                    placeholder="Amount (e.g. 1.50000000)"
                    value={newAmount}
                    onChange={e => setNewAmount(e.target.value)}
                  />
                </div>
                <button style={styles.addBtn} onClick={handleAddAsset}>
                  <PlusIcon /> Add Asset
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
