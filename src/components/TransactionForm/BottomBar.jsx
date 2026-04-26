import React, { useState } from "react";

const FONT = "'Sora', 'Segoe UI', Tahoma, Arial, sans-serif";

const BTN_CONFIG = [
  { label: "Change", icon: "✎", variant: "default" },
  { label: "Clear", icon: "⊘", variant: "default" },
  { label: "Remove", icon: "−", variant: "default" },
  { label: "Reverse", icon: "⇄", variant: "default" },
  { label: "View", icon: "◎", variant: "default" },
];

function ActionBtn({ label, icon, action, variant = "default" }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  const isOk = variant === "ok";
  const isCancel = variant === "cancel";

  /* ── colours ── */
  let bg, border, color, shadow, glowColor;
  if (isOk) {
    bg = hovered ? "#0d9488" : "var(--accent-teal)";
    border = "var(--accent-teal)";
    color = "#fff";
    glowColor = "rgba(20,184,166,0.5)";
    shadow = hovered
      ? `0 0 20px ${glowColor}, 0 4px 12px rgba(20,184,166,0.3)`
      : `0 0 8px rgba(20,184,166,0.2)`;
  } else if (isCancel) {
    bg = hovered ? "rgba(251,113,133,0.12)" : "transparent";
    border = hovered ? "var(--accent-rose)" : "var(--border-medium)";
    color = hovered ? "var(--accent-rose)" : "var(--text-muted)";
    glowColor = "rgba(251,113,133,0.4)";
    shadow = hovered ? `0 0 12px rgba(251,113,133,0.2)` : "none";
  } else {
    bg = hovered ? "var(--bg-input)" : "transparent";
    border = hovered ? "var(--border-strong)" : "var(--border-medium)";
    color = hovered ? "var(--text-primary)" : "var(--text-label)";
    glowColor = "rgba(148,163,184,0.3)";
    shadow = "none";
  }

  /* ── ripple on click ── */
  const handleMouseDown = (e) => {
    setPressed(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((r) => [...r, { id, x, y }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600);
  };

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={() => {
        setPressed(false);
        action && action();
      }}
      style={{
        position: "relative",
        overflow: "hidden",
        fontSize: 12,
        fontFamily: FONT,
        fontWeight: 500,
        backgroundColor: bg,
        color,
        border: `1px solid ${border}`,
        borderRadius: 8,
        padding: "6px 14px",
        cursor: "pointer",
        minWidth: isOk || isCancel ? 80 : 76,
        outline: "none",
        transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: shadow,
        transform: pressed
          ? "scale(0.94) translateY(1px)"
          : hovered
            ? "scale(1.04) translateY(-1px)"
            : "scale(1)",
        letterSpacing: "0.04em",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
      }}
    >
      {/* ripple layers */}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          style={{
            position: "absolute",
            left: rp.x,
            top: rp.y,
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: isOk
              ? "rgba(255,255,255,0.5)"
              : isCancel
                ? "rgba(251,113,133,0.4)"
                : "rgba(148,163,184,0.35)",
            transform: "translate(-50%,-50%) scale(0)",
            animation: "btn-ripple 0.55s ease-out forwards",
            pointerEvents: "none",
          }}
        />
      ))}

      {/* shimmer overlay on OK hover */}
      {isOk && hovered && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
            animation: "btn-shimmer 0.7s ease forwards",
            pointerEvents: "none",
          }}
        />
      )}

      {/* icon */}
      {icon && (
        <span
          style={{
            fontSize: isOk || isCancel ? 13 : 12,
            lineHeight: 1,
            opacity: hovered ? 1 : 0.7,
            transition: "opacity 0.2s, transform 0.2s",
            transform:
              hovered && variant === "default" ? "scale(1.15)" : "scale(1)",
            display: "inline-block",
          }}
        >
          {icon}
        </span>
      )}

      {label}
    </button>
  );
}

export default function BottomBar({ onClear, onReverse, onOk, onCancel }) {
  return (
    <>
      {/* keyframes injected once */}
      <style>{`
        @keyframes btn-ripple {
          0%   { transform: translate(-50%,-50%) scale(0);  opacity: 1; }
          100% { transform: translate(-50%,-50%) scale(18); opacity: 0; }
        }
        @keyframes btn-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
      `}</style>

      <div
        className="bottom-bar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "10px 14px",
          backgroundColor: "var(--bg-header-row)",
          borderTop: "1px solid var(--border-medium)",
          borderRadius: "0 0 12px 12px",
          marginTop: 10,
          flexWrap: "wrap",
          /* subtle inner top highlight */
          boxShadow: "inset 0 1px 0 var(--border-subtle)",
        }}
      >
        {/* ── Left action buttons ── */}
        <ActionBtn label="Change" action={null} />
        <ActionBtn label="Clear" action={onClear} />
        <ActionBtn label="Remove" action={null} />
        <ActionBtn label="Reverse" action={onReverse} />
        <ActionBtn label="View" action={null} />

        <div style={{ flex: 1 }} />

        {/* ── Right primary buttons ── */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          
          <ActionBtn label="OK" icon="✓" action={onOk} variant="ok" />
          <ActionBtn
            label="Cancel"
            icon="✕"
            action={onCancel}
            variant="cancel"
          />
        </div>
      </div>
    </>
  );
}
