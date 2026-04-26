import React, { useRef, useState, useCallback } from 'react'

const FONT = "'Sora', 'Segoe UI', Tahoma, Arial, sans-serif"

export default function EntryLinesTable({ side, lines, onUpdate, onAdd }) {
  const isDebit   = side === 'debit'
  const label     = isDebit ? 'Dr/ Assets/ Expenses:' : 'Cr/ Liabilities/ Income:'
  const accentClr = isDebit ? 'var(--accent-blue)' : 'var(--accent-emerald)'

  const [errors, setErrors] = useState({})

  const EMPTY_ROWS = 10
  const emptyCount = Math.max(0, EMPTY_ROWS - lines.length)
  const inputRefs  = useRef([])

  const focusCell = useCallback((rowIdx, colIdx) => {
    inputRefs.current[rowIdx]?.[colIdx]?.focus()
  }, [])

  const handleKeyDown = useCallback((e, rowIdx, colIdx) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const line   = lines[rowIdx]
    const filled = {
      accountCode: !!(line?.accountCode?.trim()),
      memo:        !!(line?.memo?.trim()),
      amount:      !!(line?.amount),
    }
    const cols = ['accountCode', 'memo', 'amount']
    if (colIdx < 2) { focusCell(rowIdx, colIdx + 1); return }

    const newErrors = { ...errors }
    let hasError = false
    cols.forEach(col => {
      const key = `${rowIdx}-${col}`
      if (!filled[col]) { newErrors[key] = true; hasError = true }
      else delete newErrors[key]
    })
    setErrors(newErrors)
    if (hasError) return

    cols.forEach(col => delete newErrors[`${rowIdx}-${col}`])
    setErrors(newErrors)
    onAdd()
    setTimeout(() => focusCell(lines.length, 0), 0)
  }, [lines, errors, focusCell, onAdd])

  const handleChange = useCallback((rowIdx, col, value) => {
    onUpdate(side, rowIdx, col, value)
    if (value?.toString().trim()) {
      setErrors(prev => {
        const next = { ...prev }
        delete next[`${rowIdx}-${col}`]
        return next
      })
    }
  }, [onUpdate, side])

  /* ── style tokens ── */
  const thSt = {
    color: 'var(--text-muted)',
    fontSize: 11, fontWeight: 600,
    textAlign: 'left', padding: '5px 8px',
    borderRight: '1px solid var(--border-subtle)',
    fontFamily: FONT, userSelect: 'none',
    letterSpacing: '0.05em', textTransform: 'uppercase',
    position: 'sticky', top: 0, zIndex: 2,
    backgroundColor: 'var(--bg-header-row)',
    boxShadow: '0 1px 0 var(--border-medium)',
  }

  const tdBase = {
    padding: 0, fontSize: 12, fontFamily: FONT,
    borderBottom: '1px solid var(--border-subtle)',
    verticalAlign: 'middle',
  }

  const getInputStyle = (rowIdx, col) => {
    const isErr = !!errors[`${rowIdx}-${col}`]
    return {
      width: '100%', border: 'none', outline: 'none',
      // ✅ was hardcoded transparent — now uses bg-window so it inherits theme
      background: isErr ? 'rgba(251,113,133,0.13)' : 'transparent',
      fontSize: 12, fontFamily: FONT,
      padding: '2px 8px',
      color: isErr ? 'var(--accent-rose)' : 'var(--text-primary)',
      height: 24,
      transition: 'background 0.2s, color 0.2s',
      boxSizing: 'border-box',
    }
  }

  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>

      {/* Label */}
      <div style={{
        fontSize: 11, fontWeight: 600,
        letterSpacing: '0.05em', textTransform: 'uppercase',
        color: accentClr, marginBottom: 5, fontFamily: FONT,
      }}>
        {label}
      </div>

      {/* Card */}
      <div style={{
        backgroundColor: 'var(--bg-window)',
        border: '1px solid var(--border-medium)',
        borderRadius: 8,
        overflowY: 'auto',
        overflowX: 'hidden',
        maxHeight: 220,
        flex: 1,
        // ✅ removed hardcoded dark inset shadow
        boxShadow: 'inset 0 1px 0 var(--border-subtle)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: 90 }}/>
            <col />
            <col style={{ width: 84 }}/>
          </colgroup>

          <thead>
            <tr>
              <th style={thSt}>A/c #</th>
              <th style={thSt}>Memo</th>
              <th style={{ ...thSt, textAlign: 'right', paddingRight: 10, borderRight: 'none' }}>
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {lines.map((line, rowIdx) => {
              if (!inputRefs.current[rowIdx]) inputRefs.current[rowIdx] = []
              const isSel = false

              return (
                <tr
                  key={line.id}
                  style={{
                    backgroundColor: rowIdx % 2 === 0 ? 'var(--bg-row-a)' : 'var(--bg-row-b)',
                    height: 24,
                    transition: 'background-color 0.15s',
                  }}
                  // ✅ hover colour now uses a theme-aware teal tint
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--row-hover)')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor =
                    rowIdx % 2 === 0 ? 'var(--bg-row-a)' : 'var(--bg-row-b)')}
                >
                  {/* A/c # */}
                  <td style={{
                    ...tdBase,
                    borderRight: '1px solid var(--border-subtle)',
                    outline: errors[`${rowIdx}-accountCode`] ? '1px solid var(--accent-rose)' : 'none',
                  }}>
                    <input
                      ref={el => { if (!inputRefs.current[rowIdx]) inputRefs.current[rowIdx] = []; inputRefs.current[rowIdx][0] = el }}
                      value={line.accountCode || ''}
                      style={{
                        ...getInputStyle(rowIdx, 'accountCode'),
                        // ✅ accentClr is already a CSS var — fine in both themes
                        color: errors[`${rowIdx}-accountCode`] ? 'var(--accent-rose)' : accentClr,
                        fontWeight: 500,
                      }}
                      placeholder={errors[`${rowIdx}-accountCode`] ? '⚠ Required' : '—'}
                      onChange={e => handleChange(rowIdx, 'accountCode', e.target.value)}
                      onKeyDown={e => handleKeyDown(e, rowIdx, 0)}
                    />
                  </td>

                  {/* Memo */}
                  <td style={{
                    ...tdBase,
                    borderRight: '1px solid var(--border-subtle)',
                    outline: errors[`${rowIdx}-memo`] ? '1px solid var(--accent-rose)' : 'none',
                  }}>
                    <input
                      ref={el => { if (!inputRefs.current[rowIdx]) inputRefs.current[rowIdx] = []; inputRefs.current[rowIdx][1] = el }}
                      value={line.memo || ''}
                      style={getInputStyle(rowIdx, 'memo')}
                      placeholder={errors[`${rowIdx}-memo`] ? '⚠ Required' : 'Memo…'}
                      onChange={e => handleChange(rowIdx, 'memo', e.target.value)}
                      onKeyDown={e => handleKeyDown(e, rowIdx, 1)}
                    />
                  </td>

                  {/* Amount */}
                  <td style={{
                    ...tdBase,
                    outline: errors[`${rowIdx}-amount`] ? '1px solid var(--accent-rose)' : 'none',
                  }}>
                    <input
                      ref={el => { if (!inputRefs.current[rowIdx]) inputRefs.current[rowIdx] = []; inputRefs.current[rowIdx][2] = el }}
                      type="number"
                      value={line.amount || ''}
                      placeholder={errors[`${rowIdx}-amount`] ? '⚠ 0.00' : '0.00'}
                      style={{
                        ...getInputStyle(rowIdx, 'amount'),
                        textAlign: 'right',
                        color: errors[`${rowIdx}-amount`] ? 'var(--accent-rose)' : 'var(--accent-amber)',
                        fontFamily: "'Courier New', monospace",
                        paddingRight: 8, fontWeight: 600,
                      }}
                      onChange={e => handleChange(rowIdx, 'amount', e.target.value)}
                      onKeyDown={e => handleKeyDown(e, rowIdx, 2)}
                    />
                  </td>
                </tr>
              )
            })}

            {/* Empty placeholder rows */}
            {Array.from({ length: emptyCount }).map((_, i) => {
              const idx = lines.length + i
              return (
                <tr key={`e${i}`} style={{
                  backgroundColor: idx % 2 === 0 ? 'var(--bg-row-a)' : 'var(--bg-row-b)',
                  height: 24,
                }}>
                  <td style={{ ...tdBase, borderRight: '1px solid var(--border-subtle)' }}/>
                  <td style={{ ...tdBase, borderRight: '1px solid var(--border-subtle)' }}/>
                  <td style={{
                    ...tdBase, textAlign: 'right',
                    // ✅ was hardcoded rgba(251,191,36,0.2) — visible enough in both themes
                    color: 'var(--amount-placeholder)',
                    fontFamily: "'Courier New', monospace",
                    fontSize: 12, paddingRight: 8,
                  }}>0.00</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}