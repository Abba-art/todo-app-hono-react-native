const API_URL = "http://localhost:3000";

function getAccessToken() {
  return localStorage.getItem("accessToken");
}

export async function apiFetch<T>(path: string, options: RequestInit = {}, retry = true): Promise<T> {
  const token = getAccessToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${path}`, { ...options, headers, credentials: "include" });

  // Gestion des erreurs
  if (!res.ok) {
    // Cas du 401 avec token : on tente le refresh
    if (res.status === 401 && retry) {
      const refreshed = await fetch(`${API_URL}/auth/refresh`, { method: "POST", credentials: "include" });
      if (refreshed.ok) {
        const data = await refreshed.json();
        localStorage.setItem("accessToken", data.accessToken);
        // 🔹 On rappelle l'API une seule fois après refresh
        return apiFetch<T>(path, options, false);
      } else {
        // 🔹 Si refresh échoue, on supprime le token et on stoppe
        localStorage.removeItem("accessToken");
        throw new Error("Session expirée, veuillez vous reconnecter");
      }
    }

    throw new Error(`Erreur API (${res.status})`);
  }

  return res.json();
}

export const AuthAPI = {
  register: (email: string, password: string) =>
    apiFetch<{ success: boolean; user: unknown }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  login: async (email: string, password: string) => {
    const data = await apiFetch<{ success: boolean; accessToken: string; user: unknown }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem("accessToken", data.accessToken);
    return data;
  },

  me: () => apiFetch<{ success: boolean; user: unknown }>("/auth/me"),
};

export const TodosAPI = {
  getAll: () => apiFetch("/todos"),
  create: (title: string) =>
    apiFetch("/todos", {
      method: "POST",
      body: JSON.stringify({ title, completed: false }),
    }),
  updateStatus: (id: number, completed: boolean) =>
    apiFetch(`/todos/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ completed }),
    }),
  updateTitle: (id: number, title: string) =>
    apiFetch(`/todos/${id}/title`, {
      method: "PUT",
      body: JSON.stringify({ title }),
    }),
  delete: (id: number) =>
    apiFetch(`/todos/${id}`, {
      method: "DELETE",
    }),
};
