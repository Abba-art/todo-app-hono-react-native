import { useEffect, useState } from "react";
import { AuthAPI } from "@/lib/api";

type User = { id: number; email: string } | null;

export function useAuth() {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setLoading(false);
      return;
    }

    AuthAPI.me()
      .then((res) => {
        if (res.success) {
          setUser(res.user);
        } else {
          localStorage.removeItem("accessToken");
        }
      })
      .catch(() => {
        localStorage.removeItem("accessToken");
      })
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    localStorage.removeItem("accessToken");
    setUser(null);
    window.location.href = "/signin";
  };

  return { user, setUser, loading, logout };
}
