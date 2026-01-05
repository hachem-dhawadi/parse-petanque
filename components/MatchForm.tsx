import React, { useState } from "react";

type Props = {
  name: string;
  score1: string;
  score2: string;
  onChangeName: (v: string) => void;
  onChangeScore1: (v: string) => void;
  onChangeScore2: (v: string) => void;
  onAdd: () => void;
};

export default function MatchForm({ name, score1, score2, onChangeName, onChangeScore1, onChangeScore2, onAdd }: Props) {
  const [error, setError] = useState<string | null>(null);

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        style={input}
        placeholder="Nom du match (Equipe A vs Equipe B)"
        value={name}
        onChange={(e) => onChangeName(e.target.value)}
      />

      <input
        style={input}
        type="number"
        placeholder="Score équipe 1"
        value={score1}
        onChange={(e) => onChangeScore1(e.target.value)}
      />

      <input
        style={input}
        type="number"
        placeholder="Score équipe 2"
        value={score2}
        onChange={(e) => onChangeScore2(e.target.value)}
      />

      {error && (
        <div style={{ color: "#b00020", marginBottom: 8 }}>{error}</div>
      )}

      <button
        style={primaryBtn}
        onClick={() => {
          setError(null);
          const n1 = Number(score1);
          const n2 = Number(score2);
          if (!name || name.trim() === "") {
            setError("Le nom du match est requis.");
            return;
          }
          if (!Number.isFinite(n1) || !Number.isFinite(n2)) {
            setError("Les scores doivent être des nombres valides.");
            return;
          }
          if (n1 < 0 || n2 < 0) {
            setError("Les scores doivent être positifs ou nuls.");
            return;
          }

          onAdd();
        }}
      >
        Ajouter le match
      </button>
    </div>
  );
}

const input = {
  width: "100%",
  padding: 10,
  marginBottom: 10,
  borderRadius: 4,
  border: "1px solid #d1d5db",
};

const primaryBtn = {
  padding: 10,
  width: "100%",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};
