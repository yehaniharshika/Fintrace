import React, { useState } from 'react'
import { ACCOUNTS } from '../../data/accounts'

const FONT = "'Sora', 'Segoe UI', Tahoma, Arial, sans-serif"

export default function AccountLookup({ onSelectAccount }) {
  const [tab,   setTab]   = useState('debit')
  const [col,   setCol]   = useState('description')
  const [query, setQuery] = useState('')
  const [selId, setSelId] = useState(null)

  const filtered = ACCOUNTS.filter(a => {
    if (!query) return true
    const q = query.toLowerCase()
    if (col === 'alias')       return a.alias.toLowerCase().startsWith(q)
    if (col === 'description') return a.name.toLowerCase().startsWith(q)
    if (col === 'acno')        return a.code.toLowerCase().startsWith(q)
    return true
  })

  const isDebitTab = tab === 'debit'
  const tabAccent  = isDebitTab ? 'var(--accent-blue)' : 'var(--accent-emerald)'

  /* ── custom radio pill ─────────────────────────────────────────── */
  const RadioPill = ({ value, label }) => {
    const active = col === value
    return (
      <label style={{
        display: 'flex', alignItems: 'center', gap: 5,
        cursor: 'pointer', fontSize: 11, fontFamily: FONT,
        fontWeight: active ? 600 : 400,
        color: active ? tabAccent : 'var(--text-muted)',
        transition: 'color 0.15s',
      }}>
        <span style={{
          width: 13, height: 13, borderRadius: '50%',
          border: `2px solid ${active ? tabAccent : 'var(--border-medium)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'border-color 0.15s', flexShrink: 0,
        }}>
          {active && (
            <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: tabAccent }}/>
          )}
        </span>
        <input
          type="radio" name={`sc-${tab}`} value={value}
          checked={active} onChange={() => setCol(value)}
          style={{ display: 'none' }}
        />
        {label}
      </label>
    )
  }

  /* ── sticky th style ────────────────────────────────────────────── */
  const thSt = {
    color: 'var(--text-muted)',
    fontSize: 11, fontWeight: 600,
    textAlign: 'left', padding: '5px 8px',
    borderRight: '1px solid var(--border-subtle)',
    fontFamily: FONT, userSelect: 'none',
    letterSpacing: '0.05em', textTransform: 'uppercase',
    /* ── sticky ── */
    position: 'sticky', top: 0, zIndex: 2,
    backgroundColor: 'var(--bg-header-row)',
    boxShadow: '0 1px 0 var(--border-medium)',
  }

  return (
    <div style={{ marginTop: 10 }}>

      {/* ── Tabs ──────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 4, marginBottom: -1, position: 'relative', zIndex: 2 }}>
        {['debit', 'credit'].map(t => {
          const active = tab === t
          const tColor = t === 'debit' ? 'var(--accent-blue)' : 'var(--accent-emerald)'
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                fontSize: 12, fontFamily: FONT,
                fontWeight: active ? 600 : 400,
                padding: '6px 28px', cursor: 'pointer',
                border: `1px solid ${active ? tColor : 'var(--border-medium)'}`,
                borderBottom: active ? '1px solid var(--bg-panel)' : '1px solid var(--border-medium)',
                backgroundColor: active ? 'var(--bg-panel)' : 'var(--bg-input)',
                color: active ? tColor : 'var(--text-muted)',
                borderRadius: '8px 8px 0 0',
                transition: 'all 0.18s',
                letterSpacing: '0.04em',
                textTransform: 'capitalize',
                outline: 'none',
                position: 'relative', zIndex: active ? 2 : 1,
                boxShadow: active ? '0 -2px 8px rgba(0,0,0,0.3)' : 'none',
              }}
              onMouseEnter={e => { if (!active) { e.target.style.color = tColor; e.target.style.borderColor = tColor } }}
              onMouseLeave={e => { if (!active) { e.target.style.color = 'var(--text-muted)'; e.target.style.borderColor = 'var(--border-medium)' } }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          )
        })}
      </div>

      {/* ── Panel ─────────────────────────────────────────────────── */}
      <div style={{
        border: '1px solid var(--border-medium)',
        borderRadius: '0 8px 8px 8px',
        backgroundColor: 'var(--bg-panel)',
        padding: '12px 12px 10px',
        position: 'relative', zIndex: 1,
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
      }}>

        {/* Search row */}
        <div className="lookup-search-row" style={{
          display: 'flex', alignItems: 'center',
          gap: 24, marginBottom: 10, flexWrap: 'wrap',
        }}>
          {/* Look-for input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontSize: 11, color: 'var(--text-muted)',
              fontFamily: FONT, lineHeight: 1.6, whiteSpace: 'nowrap',
            }}>
              In the selected column, look for<br/>characters beginning
            </span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search…"
              style={{
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-medium)',
                borderRadius: 6, color: 'var(--text-primary)',
                fontSize: 12, fontFamily: FONT,
                padding: '5px 10px', outline: 'none', width: 150,
                transition: 'border-color 0.18s, box-shadow 0.18s',
              }}
              onFocus={e => {
                e.target.style.borderColor = tabAccent
                e.target.style.boxShadow   = `0 0 0 3px ${isDebitTab ? 'rgba(56,189,248,0.18)' : 'rgba(52,211,153,0.18)'}`
              }}
              onBlur={e => { e.target.style.borderColor = ''; e.target.style.boxShadow = '' }}
            />
          </div>

          {/* Radio group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: FONT, whiteSpace: 'nowrap' }}>
              Search Column
            </span>
            <div style={{
              display: 'flex', gap: 12,
              backgroundColor: 'var(--bg-input)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 20, padding: '5px 14px',
            }}>
              <RadioPill value="alias"       label="Alias"/>
              <RadioPill value="description" label="Description"/>
              <RadioPill value="acno"        label="A/c #"/>
            </div>
          </div>
        </div>

        {/* ── Account table: ONE scroll container, ONE table ─────── */}
        <div style={{
          border: '1px solid var(--border-medium)',
          borderRadius: 8,
          overflowY: 'auto',       /* ← scroll lives here        */
          overflowX: 'hidden',
          maxHeight: 160,
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
            <colgroup>
              <col style={{ width: 130 }}/>
              <col />               {/* fluid — fills remaining width */}
              <col style={{ width: 96 }}/>
            </colgroup>

            {/* Sticky header */}
            <thead>
              <tr>
                {['Alias', 'Description', 'A/c #'].map((h, i) => (
                  <th key={h} style={{
                    ...thSt,
                    borderRight: i < 2 ? '1px solid var(--border-subtle)' : 'none',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {filtered.map((a) => {
                const isSel = selId === a.id
                return (
                  <tr
                    key={a.id}
                    style={{ cursor: 'pointer', height: 24, transition: 'background 0.12s' }}
                    onClick={() => { setSelId(a.id); onSelectAccount && onSelectAccount(a) }}
                    onMouseEnter={e => { if (!isSel) e.currentTarget.style.backgroundColor = 'rgba(20,184,166,0.1)' }}
                    onMouseLeave={e => { if (!isSel) e.currentTarget.style.backgroundColor = '' }}
                  >
                    <td style={{
                      backgroundColor: isSel ? tabAccent : 'var(--bg-lookup-a)',
                      color: isSel ? '#fff' : 'var(--text-primary)',
                      fontSize: 12, fontFamily: FONT, padding: '2px 8px',
                      borderBottom: '1px solid var(--border-subtle)',
                      borderRight: '1px solid var(--border-subtle)',
                      transition: 'background 0.12s',
                    }}>{a.alias}</td>

                    <td style={{
                      backgroundColor: isSel ? tabAccent : 'var(--bg-lookup-desc)',
                      color: isSel ? '#fff' : 'var(--accent-blue)',
                      fontSize: 12, fontFamily: FONT, padding: '2px 8px',
                      borderBottom: '1px solid var(--border-subtle)',
                      borderRight: '1px solid var(--border-subtle)',
                      transition: 'background 0.12s',
                    }}>{a.name}</td>

                    <td style={{
                      backgroundColor: isSel ? tabAccent : 'var(--bg-lookup-acno)',
                      color: isSel ? '#fff' : 'var(--accent-emerald)',
                      fontSize: 12, fontFamily: FONT, padding: '2px 8px',
                      borderBottom: '1px solid var(--border-subtle)',
                      fontWeight: 500,
                      transition: 'background 0.12s',
                    }}>{a.code}</td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={3} style={{
                  textAlign: 'center', padding: '12px 0',
                  color: 'var(--text-muted)', fontSize: 12, fontFamily: FONT,
                }}>No accounts found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}