"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import Parse from "../../services/parse";
import { getMatches, addMatch as apiAddMatch, deleteMatch as apiDeleteMatch } from "../../services/match";

type Match = {
  objectId: string;
  name: string;
  score1: number;
  score2: number;
};

export default function MatchesPage() {
  const router = useRouter();
  const [matches, setMatches] = useState<Match[]>([]);
  const [name, setName] = useState("");
  const [score1, setScore1] = useState("");
  const [score2, setScore2] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [matchToDelete, setMatchToDelete] = useState<Match | null>(null);

  // 🔐 Protect page (user must be logged in)
  useEffect(() => {
    const user = Parse.User.current();
    if (!user) {
      router.push("/");
    } else {
      loadMatches();
    }
  }, []);

const loadMatches = async (): Promise<void> => {
  try {
    const formatted = await getMatches();
    setMatches(formatted);
  } catch (error: any) {
    alert(error.message);
  }
};


  const addMatch = async () => {
    if (!name || !score1 || !score2) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      await apiAddMatch(name, Number(score1), Number(score2));

      setName("");
      setScore1("");
      setScore2("");
      loadMatches();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const deleteMatch = async (id: string) => {
    try {
      await apiDeleteMatch(id);
      loadMatches();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleConfirmDelete = async () => {
    if (!matchToDelete) return;
    await deleteMatch(matchToDelete.objectId);
    setConfirmOpen(false);
    setMatchToDelete(null);
  };

  const logout = async () => {
  try {
    await Parse.User.logOut();
    router.push("/"); // redirige vers login
  } catch (error: any) {
    alert("Erreur lors de la déconnexion : " + error.message);
  }
};


  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1>Matchs de pétanque</h1>

        {/* FORMULAIRE */}
        <div style={styles.form}>
          <input
            style={styles.input}
            placeholder="Nom du match (Equipe A vs Equipe B)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={styles.input}
            type="number"
            placeholder="Score équipe 1"
            value={score1}
            onChange={(e) => setScore1(e.target.value)}
          />

          <input
            style={styles.input}
            type="number"
            placeholder="Score équipe 2"
            value={score2}
            onChange={(e) => setScore2(e.target.value)}
          />

          <button style={styles.primaryBtn} onClick={addMatch}>
            Ajouter le match
          </button>
        </div>

        <hr />

        {/* LISTE */}
        <ul style={styles.list}>
          {matches.map((match) => (
            <li key={match.objectId} style={styles.listItem}>
              <span>
                <strong>{match.name}</strong> — {match.score1} : {match.score2}
              </span>

              <button
                style={styles.deleteBtn}
                onClick={() => {
                  setMatchToDelete(match);
                  setConfirmOpen(true);
                }}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 10 }}>
  <button style={styles.logoutBtn} onClick={logout}>
    Logout
  </button>
</div>

        {confirmOpen && (
          <div style={modalStyles.overlay} role="dialog" aria-modal="true">
            <div style={modalStyles.modal}>
              <h3 style={{ margin: 0 }}>Confirmer la suppression</h3>
              <p style={{ color: "#444" }}>
                Voulez-vous vraiment supprimer "{matchToDelete?.name}" ?
              </p>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button
                  onClick={() => {
                    setConfirmOpen(false);
                    setMatchToDelete(null);
                  }}
                  style={modalStyles.cancelBtn}
                >
                  Annuler
                </button>
                <button onClick={handleConfirmDelete} style={modalStyles.dangerBtn}>
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}



const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    paddingTop: 40,
  },
  card: {
    width: 600,
    padding: 30,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
  },
  form: {
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 4,
    border: "1px solid #d1d5db",
  },
  primaryBtn: {
    padding: 10,
    width: "100%",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #e5e7eb",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    padding: "4px 8px",
    cursor: "pointer",
  },
  logoutBtn: {
    backgroundColor: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
};

const modalStyles: Record<string, CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modal: {
    background: "#fff",
    padding: 20,
    borderRadius: 8,
    width: 360,
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  },
  cancelBtn: {
    padding: "8px 12px",
    background: "#fff",
    border: "1px solid #d1d5db",
    borderRadius: 6,
    cursor: "pointer",
  },
  dangerBtn: {
    padding: "8px 12px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
 
};
