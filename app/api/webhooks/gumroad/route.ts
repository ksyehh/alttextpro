import { NextResponse } from "next/server";

/**
 * 最小 Gumroad Ping 测试接口。
 * Gumroad 以 application/x-www-form-urlencoded 发送 POST。
 */
export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    const payload: Record<string, string> = {};

    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        payload[key] = String(value);
      });
    } else {
      const body = await request.text();
      if (body) {
        payload._raw = body;
      }
    }

    console.log("[Gumroad Ping]", payload);

    return NextResponse.json({
      ok: true,
      received: true,
      fieldCount: Object.keys(payload).length,
    });
  } catch (error) {
    console.error("[Gumroad Ping] error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process ping" },
      { status: 500 }
    );
  }
}
