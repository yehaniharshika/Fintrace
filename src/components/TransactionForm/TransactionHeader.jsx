import React, { useState, useEffect } from "react";

const FONT = "'Sora', 'Segoe UI', Tahoma, Arial, sans-serif";

const T = {
  label: {
    fontSize: 12,
    color: "var(--text-label)",
    whiteSpace: "nowrap",
    fontFamily: FONT,
    fontWeight: 500,
  },
  greenInput: {
    backgroundColor: "var(--bg-input-green)",
    border: "1px solid rgba(20,184,166,0.5)",
    borderRadius: 6,
    color: "var(--accent-teal)",
    fontSize: 12,
    fontFamily: FONT,
    padding: "4px 8px",
    outline: "none",
    fontWeight: 600,
    transition: "border-color 0.18s, box-shadow 0.18s",
    width: "100%",
    boxSizing: "border-box",
  },
  select: {
    backgroundColor: "var(--bg-input)",
    border: "1px solid var(--border-medium)",
    borderRadius: 6,
    color: "var(--text-primary)",
    fontSize: 12,
    fontFamily: FONT,
    padding: "4px 8px",
    outline: "none",
    cursor: "pointer",
    transition: "border-color 0.18s",
    appearance: "auto",
    width: "100%",
    boxSizing: "border-box",
    height: 30,
  },
};

const onFocus = (e) => {
  e.target.style.borderColor = "var(--accent-teal)";
  e.target.style.boxShadow = "0 0 0 3px rgba(20,184,166,0.2)";
};
const onBlur = (e) => {
  e.target.style.borderColor = "";
  e.target.style.boxShadow = "";
};

/* ── responsive hook ── */
function useWidth() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

export default function TransactionHeader({
  txnNo, date, setDate, detail, setDetail,
  mimicCat, setMimicCat, mimicName, setMimicName,
  autoPost, setAutoPost, mimicCategories, mimicNames,
}) {
  const width  = useWidth();
  const narrow = width < 700;   // fieldset + detail stack
  const tiny   = width < 480;   // No/Date + Mimic stack

  return (
    <div
      className="txn-header-inner"
      style={{
        display: "flex",
        flexDirection: narrow ? "column" : "row",
        gap: 10,
      }}
    >
      {/* ── Left fieldset ── */}
      <fieldset
        style={{
          flex: "1 1 50%",
          minWidth: 0,
          backgroundColor: "var(--bg-panel)",
          border: "1px solid var(--border-medium)",
          borderRadius: 10,
          padding: "8px 12px 10px",
          margin: 0,
          boxShadow: "inset 0 1px 0 var(--border-subtle)",
        }}
      >
        <legend
          style={{
            fontSize: 11,
            color: "var(--accent-teal)",
            padding: "0 6px",
            fontWeight: 600,
            letterSpacing: "0.06em",
            fontFamily: FONT,
            textTransform: "uppercase",
          }}
        >
          This Transaction
        </legend>

        {/* No/Date + Mimic row — stacks at tiny */}
        <div
          style={{
            display: "flex",
            flexDirection: tiny ? "column" : "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          {/* No. + Date */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 7,
              flex: tiny ? "unset" : "0 0 auto",
              width: tiny ? "100%" : "auto",
            }}
          >
            {/* No. */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ ...T.label, width: 32, flexShrink: 0 }}>No.</span>
              <input
                readOnly
                value={txnNo}
                style={{ ...T.greenInput, maxWidth: 140 }}
              />
            </div>
            {/* Date */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ ...T.label, width: 32, flexShrink: 0 }}>Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{ ...T.greenInput, maxWidth: 140 }}
                onFocus={onFocus}
                onBlur={onBlur}
              />
            </div>
          </div>

          {/* Mimic categ + name */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 7,
              flex: 1,
              minWidth: 0,
              width: tiny ? "100%" : "auto",
            }}
          >
            {/* Mimic categ */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: tiny ? "wrap" : "nowrap",
              }}
            >
              <span style={{ ...T.label, flexShrink: 0 }}>Mimic categ</span>
              <div style={{ flex: 1, minWidth: 100 }}>
                <select
                  value={mimicCat}
                  onChange={(e) => setMimicCat(e.target.value)}
                  style={T.select}
                  onFocus={onFocus}
                  onBlur={onBlur}
                >
                  {(mimicCategories || ["All"]).map((c) => (
                    <option
                      key={c} value={c}
                      style={{
                        backgroundColor: "var(--bg-input)",
                        color: "var(--text-primary)",
                        fontFamily: FONT,
                      }}
                    >
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mimic name */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: tiny ? "wrap" : "nowrap",
              }}
            >
              <span style={{ ...T.label, flexShrink: 0 }}>Mimic name</span>
              <div style={{ flex: 1, minWidth: 100 }}>
                <select
                  value={mimicName}
                  onChange={(e) => setMimicName(e.target.value)}
                  style={T.select}
                  onFocus={onFocus}
                  onBlur={onBlur}
                >
                  <option value="" style={{ backgroundColor: "var(--bg-input)" }} />
                  {(mimicNames || []).map((n) => (
                    <option
                      key={n} value={n}
                      style={{
                        backgroundColor: "var(--bg-input)",
                        color: "var(--text-primary)",
                        fontFamily: FONT,
                      }}
                    >
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* ── Auto post toggle ── */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 6,
            marginTop: 8,
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
            <span
              style={{
                position: "relative",
                display: "inline-block",
                width: 34, height: 18,
                borderRadius: 99,
                backgroundColor: autoPost ? "var(--accent-teal)" : "var(--border-medium)",
                transition: "background-color 0.25s ease",
                cursor: "pointer",
                flexShrink: 0,
                border: `1px solid ${autoPost ? "var(--accent-teal)" : "var(--border-strong)"}`,
              }}
            >
              <input
                type="checkbox"
                checked={autoPost}
                onChange={(e) => setAutoPost(e.target.checked)}
                style={{
                  position: "absolute", inset: 0,
                  opacity: 0, width: "100%", height: "100%",
                  margin: 0, cursor: "pointer", zIndex: 2,
                }}
              />
              <span
                style={{
                  position: "absolute",
                  top: 2,
                  left: autoPost ? 17 : 2,
                  width: 12, height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
                  transition: "left 0.25s cubic-bezier(0.4,0,0.2,1)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
            </span>
            <span style={{ ...T.label, cursor: "pointer" }}>Auto post</span>
          </label>
        </div>
      </fieldset>

      {/* ── Detail ── */}
      <div
        style={{
          flex: "1 1 50%",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          /* on narrow screens give detail a fixed min-height so it doesn't collapse */
          minHeight: narrow ? 100 : "auto",
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: "var(--accent-teal)",
            fontFamily: FONT,
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Detail
        </span>
        <div
          style={{
            flex: 1,
            backgroundColor: "var(--bg-detail)",
            border: "1px solid rgba(20,184,166,0.3)",
            borderRadius: 10,
            minHeight: narrow ? 80 : 84,
            overflow: "hidden",
            boxShadow: "inset 0 2px 8px var(--border-subtle)",
            transition: "border-color 0.18s",
          }}
          onFocusCapture={(e) => (e.currentTarget.style.borderColor = "var(--accent-teal)")}
          onBlurCapture={(e)  => (e.currentTarget.style.borderColor = "rgba(20,184,166,0.3)")}
        >
          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Enter transaction details…"
            style={{
              width: "100%", height: "100%",
              minHeight: narrow ? 76 : 80,
              backgroundColor: "transparent",
              border: "none", outline: "none",
              color: "var(--accent-emerald)",
              fontSize: 12, fontFamily: FONT,
              padding: "8px 10px",
              resize: "none", lineHeight: 1.6,
              boxSizing: "border-box",
            }}
          />
        </div>
      </div>
    </div>
  );
}