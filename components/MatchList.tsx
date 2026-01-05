import React from "react";

type Match = {
  objectId: string;
  name: string;
  score1: number;
  score2: number;
};

type Props = {
  matches: Match[];
  onRequestDelete: (m: Match) => void;
};

export default function MatchList({ matches, onRequestDelete }: Props) {
  return (
    <ul style={list}>
      {matches.map((match) => (
        <li key={match.objectId} style={listItem}>
          <span>
            <strong>{match.name}</strong> — {match.score1} : {match.score2}
          </span>

          <button style={deleteBtn} onClick={() => onRequestDelete(match)}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}

const list = {
  listStyle: "none",
  padding: 0,
};

const listItem = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 0",
  borderBottom: "1px solid #e5e7eb",
};

const deleteBtn = {
  backgroundColor: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  padding: "6px 10px",
  cursor: "pointer",
};
