import React, { useState, useEffect } from 'react'
import { useTransaction } from './hooks/useTransaction'
import TransactionHeader from './components/TransactionForm/TransactionHeader'
import EntryLinesTable   from './components/TransactionForm/EntryLinesTable'
import DifferenceBar     from './components/TransactionForm/DifferenceBar'
import AccountLookup     from './components/TransactionForm/AccountLookup'
import BottomBar         from './components/TransactionForm/BottomBar'

const FONT = "'Sora', 'Segoe UI', Tahoma, Arial, sans-serif"

/* ── Theme token sets ────────────────────────────────────────────── */
const DARK_THEME = {
  '--bg-body':        '#0f172a',
  '--bg-window':      '#1e293b',
  '--bg-panel':       '#1e293b',
  '--bg-input':       '#0f172a',
  '--bg-input-green': '#134e4a',
  '--bg-detail':      '#042f2e',
  '--bg-header-row':  '#0f172a',
  '--bg-row-a':       '#1e293b',
  '--bg-row-b':       '#172032',
  '--bg-lookup-a':    '#1e293b',
  '--bg-lookup-desc': '#0c2340',
  '--bg-lookup-acno': '#1a3a2a',
  '--accent-teal':    '#14b8a6',
  '--accent-blue':    '#38bdf8',
  '--accent-emerald': '#34d399',
  '--accent-rose':    '#fb7185',
  '--accent-amber':   '#fbbf24',
  '--text-primary':   '#f1f5f9',
  '--text-muted':     '#94a3b8',
  '--text-label':     '#cbd5e1',
  '--border-subtle':  'rgba(148,163,184,0.15)',
  '--border-medium':  'rgba(148,163,184,0.30)',
  '--border-strong':  'rgba(148,163,184,0.50)',
  '--shadow-window':  '0 25px 60px rgba(0,0,0,0.7), 0 8px 20px rgba(0,0,0,0.5)',
  '--body-bg-from':   '#1e3a5f',
  '--body-bg-to':     '#0f172a',
}

const LIGHT_THEME = {
  '--bg-body':        '#f0f4f8',
  '--bg-window':      '#ffffff',
  '--bg-panel':       '#f8fafc',
  '--bg-input':       '#f1f5f9',
  '--bg-input-green': '#d1fae5',
  '--bg-detail':      '#ecfdf5',
  '--bg-header-row':  '#e2e8f0',
  '--bg-row-a':       '#ffffff',
  '--bg-row-b':       '#f8fafc',
  '--bg-lookup-a':    '#ffffff',
  '--bg-lookup-desc': '#eff6ff',
  '--bg-lookup-acno': '#f0fdf4',
  '--accent-teal':    '#0d9488',
  '--accent-blue':    '#0284c7',
  '--accent-emerald': '#059669',
  '--accent-rose':    '#e11d48',
  '--accent-amber':   '#b45309',
  '--text-primary':   '#0f172a',
  '--text-muted':     '#64748b',
  '--text-label':     '#334155',
  '--border-subtle':  'rgba(15,23,42,0.08)',
  '--border-medium':  'rgba(15,23,42,0.18)',
  '--border-strong':  'rgba(15,23,42,0.35)',
  '--shadow-window':  '0 20px 50px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08)',
  '--body-bg-from':   '#bfdbfe',
  '--body-bg-to':     '#f0f4f8',
}

function applyTheme(tokens) {
  const root = document.documentElement
  Object.entries(tokens).forEach(([k, v]) => root.style.setProperty(k, v))
}

export default function App() {
  const tx = useTransaction()
  const [isDark, setIsDark] = useState(true)
  const [toggling, setToggling] = useState(false)

  // apply theme on mount + change
  useEffect(() => { applyTheme(isDark ? DARK_THEME : LIGHT_THEME) }, [isDark])

  const toggleTheme = () => {
    setToggling(true)
    setTimeout(() => { setIsDark(d => !d); setToggling(false) }, 180)
  }

  const handleOk = () => {
    if (!tx.isBalanced) {
      alert('Transaction not balanced!\nDebit total must equal Credit total.')
      return
    }
    alert(`Transaction ${tx.txnNo} posted successfully!`)
  }

  /* badge colours flip with theme */
  const badgeBg     = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)'
  const badgeBorder = isDark ? 'rgba(148,163,184,0.25)' : 'rgba(15,23,42,0.15)'
  const badgeColor  = isDark ? '#94a3b8' : '#475569'

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      paddingTop: 32, paddingBottom: 32,
      paddingLeft: 12, paddingRight: 12,
      fontFamily: FONT,
      background: `radial-gradient(ellipse at 30% 20%, var(--body-bg-from) 0%, var(--body-bg-to) 60%)`,
      transition: 'background 0.4s ease',
    }}>

      {/* ── Window ────────────────────────────────────────────────── */}
      <div
        className="txn-window window-enter"
        style={{
          backgroundColor: 'var(--bg-window)',
          border: '1px solid var(--border-medium)',
          borderRadius: 14,
          boxShadow: 'var(--shadow-window)',
          width: 980, minWidth: 340,
          overflow: 'hidden',
          opacity: toggling ? 0.6 : 1,
          transition: 'opacity 0.18s ease, background-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Title bar */}
        <div style={{
          background: isDark
            ? 'linear-gradient(90deg,#0f172a 0%,#1e3a5f 60%,#0f172a 100%)'
            : 'linear-gradient(90deg,#e0f2fe 0%,#bfdbfe 60%,#e0f2fe 100%)',
          color: 'var(--text-primary)',
          fontSize: 13, fontWeight: 600,
          padding: '9px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          userSelect: 'none',
          borderBottom: '1px solid var(--border-subtle)',
          letterSpacing: '0.04em',
          transition: 'background 0.3s',
        }}>
          {/* Left: dots + title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ marginLeft: 6, color: 'var(--accent-teal)', fontSize: 12 }}>
              Transaction Entry
            </span>
          </div>

          {/* Right: badge (clickable theme toggle) */}
          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 11, color: badgeColor,
              backgroundColor: badgeBg,
              border: `1px solid ${badgeBorder}`,
              borderRadius: 20, padding: '3px 10px 3px 8px',
              letterSpacing: '0.06em',
              cursor: 'pointer', outline: 'none',
              transition: 'background 0.2s, color 0.2s, transform 0.15s',
              fontFamily: FONT,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = badgeBg
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            {/* Sun / Moon icon */}
            <span style={{ fontSize: 14, lineHeight: 1 }}>
              {isDark ? '☀️' : '🌙'}
            </span>
            <span>#{tx.txnNo}</span>
          </button>
        </div>

        {/* Body */}
        <div
          className="txn-body"
          style={{ padding: '12px 14px 0', backgroundColor: 'var(--bg-window)', transition: 'background 0.3s' }}
        >
          <TransactionHeader
            txnNo={tx.txnNo}
            date={tx.date}           setDate={tx.setDate}
            detail={tx.detail}       setDetail={tx.setDetail}
            mimicCat={tx.mimicCat}   setMimicCat={tx.setMimicCat}
            mimicName={tx.mimicName} setMimicName={tx.setMimicName}
            autoPost={tx.autoPost}   setAutoPost={tx.setAutoPost}
            mimicCategories={tx.mimicCategories}
            mimicNames={tx.mimicNames}
          />

          {/* DR / CR tables */}
          <div className="txn-tables-row" style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <EntryLinesTable
              side="debit"  lines={tx.debitLines}
              total={tx.drTotal}
              onUpdate={tx.updateLine} onRemove={tx.removeLine}
              onAdd={() => tx.addLine('debit')}
            />
            <EntryLinesTable
              side="credit" lines={tx.creditLines}
              total={tx.crTotal}
              onUpdate={tx.updateLine} onRemove={tx.removeLine}
              onAdd={() => tx.addLine('credit')}
            />
          </div>

          <DifferenceBar difference={tx.difference} />
          <AccountLookup />
        </div>

        <BottomBar
          onClear={tx.clearAll}
          onReverse={tx.reverseEntries}
          onOk={handleOk}
          onCancel={tx.clearAll}
        />
      </div>
    </div>
  )
}