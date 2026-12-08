import { useEffect, useRef } from "react";

const COLORS = {
  success: "var(--green)",
  error: "var(--red)",
  info: "var(--accent)",
};

const ICONS = { success: "✓", error: "✕", info: "i" };

export default function Toast({ msg, type = "success", onClose }) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const timer = setTimeout(() => onCloseRef.current(), 5000);
    return () => clearTimeout(timer);
  }, []);

  const color = COLORS[type] || COLORS.info;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="anim-slidein"
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        background: "var(--surface)",
        border: `1px solid color-mix(in srgb, ${color} 25%, transparent)`,
        borderLeft: `3px solid ${color}`,
        padding: "12px 16px",
        borderRadius: "var(--r-sm)",
        boxShadow: "var(--sh-md)",
        display: "flex",
        gap: 10,
        alignItems: "center",
        fontSize: 14,
        maxWidth: 320,
        color: "var(--t1)",
      }}
    >
      <span aria-hidden="true" style={{ color, fontWeight: 700, fontSize: 16 }}>{ICONS[type] || ICONS.info}</span>
      <span style={{ color: "var(--t1)", fontWeight: 500, flex: 1 }}>{msg}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="dc-icon-btn"
        style={{ minHeight: 28, minWidth: 28, padding: 4, color: "var(--t2)" }}
      >
        ×
      </button>
    </div>
  );
}
