"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Session, User } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase";

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  role: "finder" | "owner";
}

interface AuthContextType {
  session: Session | null;
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, role: "finder" | "owner") => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const initAuth = async () => {
      try {
        const supabase = getSupabaseClient();
        if (!supabase) {
          setLoading(false);
          return;
        }

        const {
          data: { session },
        } = await supabase.auth.getSession();
        setSession(session);
        setUser(session?.user || null);

        if (session?.user) {
          await fetchUserProfile(session.user.id);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    // Subscribe to auth changes
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      setUser(session?.user || null);

      if (session?.user) {
        await fetchUserProfile(session.user.id);
      } else {
        setUserProfile(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId: string) => {
    try {
      const supabase = getSupabaseClient();
      if (!supabase) return;

      const { data, error } = await (supabase
        .from("users") as any)
        .select("*")
        .eq("id", userId)
        .single();

      if (error) throw error;
      setUserProfile(data as UserProfile);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
    role: "finder" | "owner"
  ) => {
    try {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error("Supabase not initialized");

      // Use the v2 `signUp` signature: credentials + optional options (metadata)
      if (!supabase.auth || typeof supabase.auth.signUp !== "function") {
        throw new Error("Supabase auth.signUp is not available on the client instance.");
      }

      let data: any = null;
      let signUpError: any = null;

      try {
        data = (await supabase.auth.signUp({ email, password }))?.data;
      } catch (err) {
        signUpError = err;
      }

      if (signUpError) {
        // Provide actionable diagnostic info for "Failed to fetch" cases
        const supabaseUrl = (process as any).env?.NEXT_PUBLIC_SUPABASE_URL ||
          (typeof window !== 'undefined' ? (window as any).__NEXT_DATA__?.env?.NEXT_PUBLIC_SUPABASE_URL : undefined) ||
          process.env.NEXT_PUBLIC_SUPABASE_URL;

        console.error("Supabase signUp failed:", signUpError);
        console.error("Supabase URL (for debugging):", supabaseUrl);

        // Common cause hint
        throw new Error(
          `${signUpError?.message || signUpError}. Failed to reach Supabase. Check your NEXT_PUBLIC_SUPABASE_URL, network connectivity, and that the Supabase project is reachable from your machine.`
        );
      }

      // For backward compatible shape where `data` may be nested
      const signUpData = data || (data === null ? null : data);

      if (signUpData?.user) {
        // Create user profile
        const { error: profileError } = await (supabase.from("users") as any).insert({
          id: signUpData.user.id,
          email,
          full_name: fullName,
          role,
        });

        if (profileError) throw profileError;
        await fetchUserProfile(signUpData.user.id);
      }
    } catch (error) {
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error("Supabase not initialized");

      const res = await supabase.auth.signInWithPassword({ email, password });

      // The Supabase client returns an object with `data` and `error` fields.
      // Log full shape for easier debugging when sign-in fails.
      if (res.error) {
        console.error("Supabase signIn error:", res.error, "response:", res);
        // Throw a normalized Error so the UI can display a user-friendly message.
        throw new Error(res.error.message || "Invalid login credentials");
      }

      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error("Supabase not initialized");

      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUserProfile(null);
    } catch (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        userProfile,
        loading,
        signUp,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
