"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const router = useRouter();
  const { user, userProfile, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user && userProfile) {
        // Redirect based on role
        if (userProfile.role === "owner") {
          router.push("/owner/dashboard");
        } else {
          router.push("/finder/search");
        }
      } else {
        router.push("/login");
      }
    }
  }, [loading, user, userProfile, router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Room Finder</h1>
        <p className="text-xl text-gray-600 mb-4">
          Find your perfect room rental
        </p>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
      </div>
    </main>
  );
}
