"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthProvider";

export default function LoginForm() {
  const { signIn, signUp } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signIn(email, password);
      router.push("/matches");
    } catch (err: any) {
      alert(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    setLoading(true);
    try {
      await signUp(email, password);
      router.push("/matches");
    } catch (err: any) {
      alert(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Pétanque – Connexion</h1>

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div style={styles.buttons}>
          <button style={styles.primaryBtn} onClick={handleLogin} disabled={loading}>
            {loading ? "..." : "Se connecter"}
          </button>

          <button style={styles.secondaryBtn} onClick={handleSignup} disabled={loading}>
            {loading ? "..." : "Créer un compte"}
          </button>
        </div>
      </div>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  card: {
    width: 350,
    padding: 30,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
  },
  title: {
    marginBottom: 20,
    textAlign: "center" as const,
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 4,
    border: "1px solid #d1d5db",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 10,
  },
  primaryBtn: {
    padding: "8px 12px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "8px 12px",
    backgroundColor: "#f3f4f6",
    border: "1px solid #d1d5db",
    borderRadius: 4,
    cursor: "pointer",
  },
};
