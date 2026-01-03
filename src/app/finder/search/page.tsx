"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import SearchFilters from "@/components/SearchFilters";
import RoomCard from "@/components/RoomCard";
import { fetchRooms } from "@/lib/utils";
import { RoomWithImages, RoomFilter } from "@/types";

export default function SearchPage() {
  const router = useRouter();
  const { user, userProfile, loading: authLoading } = useAuth();
  const [rooms, setRooms] = useState<RoomWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<RoomFilter>({});

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    const loadRooms = async () => {
      try {
        setLoading(true);
        const data = await fetchRooms(filters);
        setRooms(data);
      } catch (error: any) {
        const describeError = (err: any) => {
          try {
            // Include non-enumerable properties where possible
            const props = Object.getOwnPropertyNames(err || {}).reduce((acc: any, k) => {
              try { acc[k] = (err as any)[k]; } catch { acc[k] = undefined; }
              return acc;
            }, {});
            return JSON.stringify(props, null, 2);
          } catch (e) {
            return String(err);
          }
        };

        console.error("Error fetching rooms:", error, describeError(error));
      } finally {
        setLoading(false);
      }
    };

    loadRooms();
  }, [filters]);

  if (authLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Room Finder</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">
              {userProfile?.full_name}
            </span>
            <button
              onClick={() => {
                // Sign out logic
                router.push("/login");
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <SearchFilters filters={filters} setFilters={setFilters} />

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No rooms found matching your criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
