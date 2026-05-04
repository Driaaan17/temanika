import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { Order } from "@/context/AppContext";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");

  if (!email) return NextResponse.json([]);

  const orders = await readDb<Order[]>("orders.json");
  // In a real app, we would store email in Order interface or filter by user association
  // For this mockup, we'll just return all orders or filter if we add userEmail to Order
  return NextResponse.json(orders);
}

export async function POST(request: Request) {
  try {
    const order = await request.json();
    const orders = await readDb<Order[]>("orders.json");
    
    const newOrders = [order, ...orders];
    await writeDb("orders.json", newOrders);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save order" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status, rating } = await request.json();
    const orders = await readDb<Order[]>("orders.json");
    
    const updatedOrders = orders.map(o => {
      if (o.id === id) {
        return { 
          ...o, 
          ...(status !== undefined && { status }), 
          ...(rating !== undefined && { rating }) 
        };
      }
      return o;
    });
    
    await writeDb("orders.json", updatedOrders);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
