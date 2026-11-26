"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { DemoUser } from "@/types";

interface AuthState {
  user: DemoUser | null;
  login: (user: DemoUser) => void;
  logout: () => void;
}

// UI-only demo session. Real authentication and checkout need a server.
export const useAuthStore = create<AuthState>()(persist((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}), { name: "form-field-demo-session", storage: createJSONStorage(() => sessionStorage) }));
