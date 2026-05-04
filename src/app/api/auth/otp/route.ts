import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { User } from "@/context/AppContext";

export async function POST(request: Request) {
  try {
    const { phone, email, name, action } = await request.json();

    if (action === "send") {
      console.log(`[AUTH] Sending OTP to ${phone || email}`);
      return NextResponse.json({ success: true, message: "OTP sent successfully" });
    }

    if (action === "verify") {
      const users = await readDb<User[]>("users.json");
      let user = users.find(u => u.email === email || u.phone === phone);

      if (!user) {
        user = {
          name: name || "User " + Math.floor(Math.random() * 1000),
          email: email || "",
          phone: phone || "",
          role: "user",
          verificationStatus: "unverified"
        };
        const updatedUsers = [...users, user];
        await writeDb("users.json", updatedUsers);
      }

      return NextResponse.json({ success: true, user });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Auth failed" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { email, ...updates } = await request.json();
    const users = await readDb<User[]>("users.json");
    
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    users[userIndex] = { ...users[userIndex], ...updates };
    await writeDb("users.json", users);

    return NextResponse.json({ success: true, user: users[userIndex] });
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
