import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { Friend } from "@/data/friends";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const location = searchParams.get("location");
  const id = searchParams.get("id");

  const { friends } = await readDb<{ friends: Friend[] }>("friends.json");

  if (id) {
    const friend = friends.find(f => f.id === parseInt(id));
    return NextResponse.json(friend || { error: "Friend not found" }, { status: friend ? 200 : 404 });
  }

  let filtered = [...friends];

  if (location && location !== "Jakarta") {
    // If not "Jakarta" (default/global), prioritize the specific city
    filtered = filtered.filter(f => f.location.toLowerCase().includes(location.toLowerCase()));
  }

  if (category) {
    filtered = filtered.filter(f => f.activities.some(act => act.toLowerCase().includes(category.toLowerCase())));
  }

  if (search) {
    filtered = filtered.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.tag.toLowerCase().includes(search.toLowerCase()));
  }

  return NextResponse.json(filtered);
}
