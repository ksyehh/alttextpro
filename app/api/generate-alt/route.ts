import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OpenAI API key is not configured. Please add OPENAI_API_KEY to .env.local" },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const imageFile = formData.get("image") as File | null;

    if (!imageFile || !(imageFile instanceof File)) {
      return NextResponse.json(
        { error: "No image provided. Please upload an image." },
        { status: 400 }
      );
    }

    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString("base64");
    const mimeType = imageFile.type || "image/png";
    const dataUrl = `data:${mimeType};base64,${base64}`;

    const openai = new OpenAI({ apiKey });

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content:
            "You are an expert at writing alt text for images. Generate a concise, descriptive alt text that follows accessibility best practices. The alt text should describe the image content clearly and succinctly for screen readers. Output only the alt text, no additional commentary.",
        },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: dataUrl },
            },
          ],
        },
      ],
      max_tokens: 300,
    });

    const altText =
      response.choices[0]?.message?.content?.trim() ||
      "Unable to generate alt text for this image.";

    return NextResponse.json({ altText });
  } catch (error) {
    console.error("OpenAI API error:", error);
    return NextResponse.json(
      { error: "OpenAI 请求失败，请稍后重试" },
      { status: 500 }
    );
  }
}
