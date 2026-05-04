import { NextResponse } from "next/server";
// @ts-expect-error midtrans-client lacks types
import midtransClient from "midtrans-client";

export async function POST(request: Request) {
  try {
    const { orderId, grossAmount, friendName } = await request.json();

    // Create Snap API instance
    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY || "",
      clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "",
    });

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: grossAmount,
      },
      item_details: [
        {
          id: `ITEM-${orderId}`,
          price: grossAmount,
          quantity: 1,
          name: `Sesi dengan ${friendName}`,
        },
      ],
      customer_details: {
        first_name: "Customer",
        last_name: "Temanika",
        email: "customer@temanika.com",
        phone: "081234567890",
      },
      enabled_payments: ["qris"],
      credit_card: {
        secure: true,
      },
    };

    const transaction = await snap.createTransaction(parameter);
    
    return NextResponse.json({
      token: transaction.token,
      redirect_url: transaction.redirect_url
    });
  } catch (error: any) {
    console.error("Midtrans Error:", error);
    return NextResponse.json(
      { error: "Failed to create transaction", details: error.message },
      { status: 500 }
    );
  }
}
