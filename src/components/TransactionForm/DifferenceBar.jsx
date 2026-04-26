import React, { useState, useEffect } from "react";
import { HiMiniArrowSmallRight, HiMiniArrowSmallLeft } from "react-icons/hi2";

const FONT = "'Sora', 'Segoe UI', Tahoma, Arial, sans-serif";

function useWidth() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

export default function DifferenceBar({ difference }) {
  const width = useWidth();
  const tiny = width < 400; // hide side labels completely
  const small = width < 500; // shrink fonts + padding

  const balanced = Math.abs(difference) < 0.001;
  const statusColor = balanced ? "var(--accent-emerald)" : "var(--accent-rose)";
  const statusLabel = balanced ? "Balanced" : "Unbalanced";

  const glowRgba = balanced
    ? "rgba(52,211,153,0.35)"
    : "rgba(251,113,133,0.35)";
  const glowSoft = balanced
    ? "rgba(52,211,153,0.12)"
    : "rgba(251,113,133,0.12)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: small ? 6 : 12,
        padding: small ? "6px 0 4px" : "10px 0 6px",
        fontFamily: FONT,
        marginTop: small ? 6 : 15,
        flexWrap: "nowrap",
        minWidth: 0,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 3, flexShrink: 0 }}
      >
        <span
          style={{
            fontSize: small ? 9 : 11,
            fontWeight: 600,
            color: "var(--text-muted)",
            letterSpacing: "0.07em",
            textTransform: "uppercase",
          }}
        >
          Difference
        </span>
        <HiMiniArrowSmallRight
          size={small ? 13 : 24}
          color="var(--text-muted)"
          style={{ opacity: 0.6 }}
        />
      </div>

      {/* ── Main pill ── */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          borderRadius: 24,
          overflow: "hidden",
          border: `1px solid ${statusColor}`,
          boxShadow: `0 0 0 3px ${glowSoft}, 0 0 ${small ? 10 : 18}px ${glowRgba}`,
          transition: "box-shadow 0.4s ease, border-color 0.4s ease",
          animation: balanced
            ? "pulse-balanced 2.8s ease-in-out infinite"
            : "none",
          flexShrink: 0,
        }}
      >
        {/* left segment — amount */}
        <div
          style={{
            backgroundColor: "var(--bg-input)",
            padding: small ? "4px 10px" : "5px 16px",
            display: "flex",
            alignItems: "center",
            gap: small ? 4 : 6,
          }}
        >
          {/* dot */}
          <span
            style={{
              width: small ? 5 : 7,
              height: small ? 5 : 7,
              borderRadius: "50%",
              backgroundColor: statusColor,
              boxShadow: `0 0 6px ${glowRgba}`,
              flexShrink: 0,
              animation: balanced
                ? "dot-breathe 2.8s ease-in-out infinite"
                : "dot-blink 1s ease-in-out infinite",
            }}
          />

          <span
            style={{
              fontSize: small ? 12 : 15,
              fontFamily: "'Courier New', monospace",
              fontWeight: 700,
              color: statusColor,
              letterSpacing: "0.06em",
              minWidth: small ? 48 : 64,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            {Math.abs(difference).toFixed(2)}
          </span>
        </div>

        {/* divider */}
        <div
          style={{
            width: 1,
            alignSelf: "stretch",
            backgroundColor: statusColor,
            opacity: 0.4,
          }}
        />

        {/* right segment — status */}
        <div
          style={{
            background: `linear-gradient(135deg, ${glowSoft} 0%, transparent 100%)`,
            padding: small ? "4px 8px" : "5px 14px",
            display: "flex",
            alignItems: "center",
            gap: small ? 3 : 5,
          }}
        >
          <span
            style={{
              fontSize: small ? 10 : 11,
              fontWeight: 800,
              color: statusColor,
              lineHeight: 1,
            }}
          >
            {balanced ? "✓" : "✕"}
          </span>
          <span
            style={{
              fontSize: small ? 9 : 10,
              fontWeight: 700,
              color: statusColor,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {/* on tiny show short label */}
            {tiny ? (balanced ? "OK" : "Off") : statusLabel}
          </span>
        </div>
      </div>

      {/* ── Right arrow + label — hidden on tiny ── */}
      {!tiny && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            flexShrink: 0,
          }}
        >
          <HiMiniArrowSmallLeft
            size={small ? 13 : 24}
            color="var(--text-muted)"
            style={{ opacity: 0.6 }}
          />
          <span
            style={{
              fontSize: small ? 9 : 11,
              fontWeight: 600,
              color: "var(--text-muted)",
              letterSpacing: "0.07em",
              textTransform: "uppercase",
            }}
          >
            Difference
          </span>
        </div>
      )}

      <style>{`
        @keyframes dot-breathe {
          0%, 100% { opacity: 1;   transform: scale(1);    }
          50%       { opacity: 0.5; transform: scale(0.75); }
        }
        @keyframes dot-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}
