"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Parse from "../services/parse";

type User = {
  id: string;
  email?: string;
  username?: string;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const pUser = Parse.User.current();
    if (pUser) {
      setUser({
        id: pUser.id as string,
        email: pUser.get?.("email") as string | undefined,
        username: pUser.get?.("username") as string | undefined,
      });
    }
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    const pUser = new Parse.User();
    pUser.set("username", email);
    pUser.set("email", email);
    pUser.set("password", password);

    try {
      const u = await pUser.signUp();
      setUser({
        id: u.id as string,
        email: u.get?.("email") as string | undefined,
        username: u.get?.("username") as string | undefined,
      });
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const u = await Parse.User.logIn(email, password);
      setUser({
        id: u.id as string,
        email: u.get?.("email") as string | undefined,
        username: u.get?.("username") as string | undefined,
      });
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      await Parse.User.logOut();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
