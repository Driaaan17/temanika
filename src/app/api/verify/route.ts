import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { image, email } = await request.json();

    if (!image) {
      return NextResponse.json({ error: "Foto tidak ditemukan" }, { status: 400 });
    }

    // Simulasi pemrosesan backend (misal: verifikasi AI atau simpan ke storage)
    console.log(`[BACKEND] Verifikasi diajukan untuk user: ${email}`);
    console.log(`[BACKEND] Ukuran gambar: ${Math.round(image.length / 1024)} KB`);

    // Simulasi delay jaringan
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({ 
      success: true, 
      message: "Verifikasi identitas berhasil diajukan ke staff." 
    });
  } catch (error) {
    console.error("[BACKEND ERROR] Verification failed:", error);
    return NextResponse.json({ error: "Gagal memproses verifikasi" }, { status: 500 });
  }
}
