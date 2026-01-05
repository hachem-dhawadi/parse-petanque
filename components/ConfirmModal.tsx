import React, { type CSSProperties } from "react";

type Props = {
  open: boolean;
  title?: string;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({ open, title, message, onConfirm, onCancel }: Props) {
  if (!open) return null;

  return (
    <div style={overlay as CSSProperties} role="dialog" aria-modal="true">
      <div style={modal as CSSProperties}>
        <h3 style={{ margin: 0 }}>{title || "Confirmer"}</h3>
        {message && <p style={{ color: "#444" }}>{message}</p>}
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onCancel} style={cancelBtn as CSSProperties}>
            Annuler
          </button>
          <button onClick={onConfirm} style={dangerBtn as CSSProperties}>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modal = {
  background: "#fff",
  padding: 20,
  borderRadius: 8,
  width: 360,
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
};

const cancelBtn = {
  padding: "8px 12px",
  background: "#fff",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  cursor: "pointer",
};

const dangerBtn = {
  padding: "8px 12px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};
