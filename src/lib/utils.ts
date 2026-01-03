import { getSupabaseClient } from "./supabase";
import { RoomFilter, RoomWithImages } from "@/types";

export async function uploadImage(
  file: File,
  roomId: string
): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const fileExt = file.name.split(".").pop();
  const fileName = `${roomId}/${Date.now()}.${fileExt}`;

  const { data, error } = await supabase.storage
    .from("room-images")
    .upload(fileName, file);

  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from("room-images").getPublicUrl(fileName);

  return publicUrl;
}

export async function deleteImage(imagePath: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { error } = await supabase.storage
    .from("room-images")
    .remove([imagePath]);

  if (error) throw error;
}

export async function fetchRooms(filters?: RoomFilter): Promise<RoomWithImages[]> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  let query = (supabase.from("rooms") as any).select(`
    *,
    room_images (*)
  `);

  if (filters?.location) {
    query = query.ilike("location", `%${filters.location}%`);
  }

  if (filters?.priceMin) {
    query = query.gte("price", filters.priceMin);
  }

  if (filters?.priceMax) {
    query = query.lte("price", filters.priceMax);
  }

  if (filters?.propertyType) {
    query = query.eq("property_type", filters.propertyType);
  }

  if (filters?.tenantPreference) {
    query = query.eq("tenant_preference", filters.tenantPreference);
  }

  if (filters?.bhkCount) {
    query = query.eq("bhk_count", filters.bhkCount);
  }

  if (filters?.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
    );
  }

  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) throw error;

  return (data as RoomWithImages[]) || [];
}

export async function fetchRoomById(roomId: string): Promise<RoomWithImages | null> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { data, error } = await (supabase
    .from("rooms") as any)
    .select(`
      *,
      room_images (*)
    `)
    .eq("id", roomId)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }

  return data as RoomWithImages;
}

export async function createRoom(
  ownerId: string,
  roomData: {
    title: string;
    description: string;
    location: string;
    price: number;
    property_type: string;
    tenant_preference: string;
    bhk_count: number;
  }
): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { data, error } = await (supabase
    .from("rooms") as any)
    .insert({
      owner_id: ownerId,
      ...roomData,
    })
    .select("id")
    .single();

  if (error) throw error;

  return data.id;
}

export async function updateRoom(
  roomId: string,
  roomData: Partial<{
    title: string;
    description: string;
    location: string;
    price: number;
    property_type: string;
    tenant_preference: string;
    bhk_count: number;
  }>
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { error } = await (supabase
    .from("rooms") as any)
    .update({
      ...roomData,
      updated_at: new Date().toISOString(),
    })
    .eq("id", roomId);

  if (error) throw error;
}

export async function deleteRoom(roomId: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  // Delete images first
  const { data: images, error: imagesError } = await (supabase
    .from("room_images") as any)
    .select("image_url")
    .eq("room_id", roomId);

  if (imagesError) throw imagesError;

  if (images && images.length > 0) {
    const imagePaths = (images as any[]).map((img: any) => {
      const url = new URL(img.image_url);
      return url.pathname.replace("/storage/v1/object/public/room-images/", "");
    });

    const { error: deleteError } = await supabase.storage
      .from("room-images")
      .remove(imagePaths);

    if (deleteError) throw deleteError;
  }

  // Delete room
  const { error } = await (supabase
    .from("rooms") as any)
    .delete()
    .eq("id", roomId);

  if (error) throw error;
}

export async function addRoomImage(
  roomId: string,
  imageUrl: string,
  displayOrder: number
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { error } = await (supabase
    .from("room_images") as any)
    .insert({
    room_id: roomId,
    image_url: imageUrl,
    display_order: displayOrder,
  });

  if (error) throw error;
}

export async function deleteRoomImage(imageId: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { error } = await (supabase
    .from("room_images") as any)
    .delete()
    .eq("id", imageId);

  if (error) throw error;
}

export async function getRoomsByOwner(ownerId: string): Promise<RoomWithImages[]> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase not initialized");

  const { data, error } = await (supabase
    .from("rooms") as any)
    .select(`
      *,
      room_images (*)
    `)
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data as RoomWithImages[]) || [];
}
