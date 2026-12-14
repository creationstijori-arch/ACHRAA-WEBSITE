"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isLoggedIn: boolean;
  email: string | null;
  name: string | null;
  /** Prototype login — not a production auth system */
  login: (email: string, name?: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      email: null,
      name: null,
      login: (email, name) =>
        set({
          isLoggedIn: true,
          email,
          name: name?.trim() || email.split("@")[0] || "ACHRAA Guest",
        }),
      logout: () => set({ isLoggedIn: false, email: null, name: null }),
    }),
    {
      name: "achraa-auth",
      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        email: state.email,
        name: state.name,
      }),
    },
  ),
);
