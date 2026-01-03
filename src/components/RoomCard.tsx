"use client";

import { RoomWithImages } from "@/types";
import Image from "next/image";
import Link from "next/link";

interface RoomCardProps {
  room: RoomWithImages;
}

export default function RoomCard({ room }: RoomCardProps) {
  const mainImage = room.room_images?.[0]?.image_url;

  return (
    <Link href={`/finder/room/${room.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300 overflow-hidden cursor-pointer">
        {/* Image */}
        <div className="relative h-48 bg-gray-200">
          {mainImage ? (
            <Image
              src={mainImage}
              alt={room.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No image
            </div>
          )}
          {room.room_images && room.room_images.length > 1 && (
            <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
              +{room.room_images.length - 1} photos
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {room.title}
          </h3>

          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {room.description}
          </p>

          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Location:</span>
              <span className="font-medium">{room.location}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Type:</span>
              <span className="font-medium">{room.property_type}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Tenant:</span>
              <span className="font-medium">{room.tenant_preference}</span>
            </div>
          </div>

          {/* Price */}
          <div className="border-t pt-3">
            <div className="text-2xl font-bold text-indigo-600">
              ₹{room.price.toLocaleString()}
              <span className="text-sm text-gray-600 font-normal">/month</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
