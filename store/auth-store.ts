"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RegionCode } from "@/types/commerce";

interface AuthState {
  isLoggedIn: boolean;
  email: string | null;
  name: string | null;
  /** Synced shopping region preference when an account is present */
  preferredRegionCode: RegionCode | null;
  /** Prototype login — not a production auth system */
  login: (email: string, name?: string) => void;
  logout: () => void;
  setPreferredRegion: (code: RegionCode | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      email: null,
      name: null,
      preferredRegionCode: null,
      login: (email, name) =>
        set({
          isLoggedIn: true,
          email,
          name: name?.trim() || email.split("@")[0] || "ACHRAA Guest",
        }),
      logout: () =>
        set({
          isLoggedIn: false,
          email: null,
          name: null,
          preferredRegionCode: null,
        }),
      setPreferredRegion: (code) => set({ preferredRegionCode: code }),
    }),
    {
      name: "achraa-auth",
      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        email: state.email,
        name: state.name,
        preferredRegionCode: state.preferredRegionCode,
      }),
    },
  ),
);
