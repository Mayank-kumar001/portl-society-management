import { create } from "zustand";
import { authClient } from "../utils/auth-client";
import type { AuthUser, Role } from "../types/auth";

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;

  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (
    name: string,
    email: string,
    password: string,
  ) => Promise<string | null>;
  signOut: () => Promise<void>;
  getToken: () => Promise<string | null>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,

  signIn: async (email: string, password: string) => {
    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });
      if (error) return error.message ?? "Sign in failed";
      return null;
    } catch (error) {
      return "Sign in failed";
    }
  },
  signUp: async (name, email, password,) => {
    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        role:"RESIDENT"
      });
      console.log("error",error)

      if (error) return error.message ?? "Sign up failed";

      return null;
    } catch(error:any) {
        console.log(error.message)
      return "Sign up failed..";
    }
  },
  signOut: async () => {
    await authClient.signOut();
    set({ user: null });
  },
  getToken: async () => {
    const { data } = await authClient.getSession();
    return data?.session.token ?? null;
  },
}));
