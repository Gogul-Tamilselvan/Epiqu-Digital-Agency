"use client";

import { useState, useEffect } from "react";

export interface User {
  uid: string;
  email: string | null;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Mock user for frontend only, or leave null if no backend
    // setUser({ uid: "123", email: "mock@example.com" });
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setUser({ uid: "123", email });
    return { error: null };
  };

  const logout = async () => {
    setUser(null);
    return { error: null };
  };

  return { user, loading, login, logout };
};
