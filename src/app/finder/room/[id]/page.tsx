"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { fetchRoomById } from "@/lib/utils";
import { RoomWithImages } from "@/types";
import Image from "next/image";

export default function RoomDetailPage() {
  const router = useRouter();
  const params = useParams();
  const roomId = params.id as string;
  const { user, loading: authLoading } = useAuth();
  const [room, setRoom] = useState<RoomWithImages | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    const loadRoom = async () => {
      try {
        setLoading(true);
        const data = await fetchRoomById(roomId);
        if (data) {
          setRoom(data);
        } else {
          router.push("/finder/search");
        }
      } catch (error) {
        console.error("Error fetching room:", error);
        router.push("/finder/search");
      } finally {
        setLoading(false);
      }
    };

    if (roomId) {
      loadRoom();
    }
  }, [roomId, router]);

  if (authLoading || !user || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600">Room not found</p>
      </div>
    );
  }

  const selectedImage = room.room_images?.[selectedImageIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => router.back()}
            className="text-indigo-600 hover:text-indigo-700 mb-4"
          >
            ← Back
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {/* Image Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            <div className="lg:col-span-2">
              {/* Main Image */}
              <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden mb-4">
                {selectedImage?.image_url ? (
                  <Image
                    src={selectedImage.image_url}
                    alt="Room"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    No image available
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {room.room_images && room.room_images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {room.room_images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative h-20 w-20 rounded overflow-hidden flex-shrink-0 border-2 transition ${
                        selectedImageIndex === idx
                          ? "border-indigo-600"
                          : "border-gray-300"
                      }`}
                    >
                      <Image
                        src={img.image_url}
                        alt={`Room ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Room Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {room.title}
                </h1>
                <p className="text-gray-600">{room.location}</p>
              </div>

              {/* Price */}
              <div className="border-t border-b py-4">
                <p className="text-gray-600 mb-2">Price</p>
                <p className="text-4xl font-bold text-indigo-600">
                  ₹{room.price.toLocaleString()}
                  <span className="text-lg text-gray-600 font-normal">/month</span>
                </p>
              </div>

              {/* Details Grid */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Property Type:</span>
                  <span className="font-semibold">{room.property_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tenant Preference:</span>
                  <span className="font-semibold">
                    {room.tenant_preference}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">BHK:</span>
                  <span className="font-semibold">{room.bhk_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Images:</span>
                  <span className="font-semibold">
                    {room.room_images?.length || 0}
                  </span>
                </div>
              </div>

              {/* Contact Button */}
              <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                Contact Owner
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 border-t">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-600 leading-relaxed">{room.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
