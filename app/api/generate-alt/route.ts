import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OpenAI API key is not configured. Please add OPENAI_API_KEY to .env.local" },
      { status: 500 }
    );
  }

  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.slice("Bearer ".length)
      : null;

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

    let userId: string | null = null;
    let hasEnoughCredits = false;
    let subscriptionCredits = 0;
    let permanentCredits = 0;

    if (token) {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        console.error("Supabase env vars missing");
      } else {
        const supabase = createClient(supabaseUrl, supabaseAnonKey, {
          global: {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        });

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          userId = user.id;

          const { data: creditsRow, error: creditsError } = await supabase
            .from("user_credits")
            .select(
              "user_id, permanent_credits, subscription_credits_remaining"
            )
            .eq("user_id", user.id)
            .maybeSingle();

          if (creditsError) {
            console.error("Failed to fetch user_credits:", creditsError);
          } else if (creditsRow) {
            subscriptionCredits =
              creditsRow.subscription_credits_remaining ?? 0;
            permanentCredits = creditsRow.permanent_credits ?? 0;
            const totalCredits = subscriptionCredits + permanentCredits;
            hasEnoughCredits = totalCredits >= 1;
          }
        }
      }
    }

    if (userId && !hasEnoughCredits) {
      return NextResponse.json(
        {
          error: "点数已用完，请升级付费方案。",
          code: "no_credits",
        },
        { status: 403 }
      );
    }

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

    if (userId && hasEnoughCredits) {
      const useFromSubscription = Math.min(subscriptionCredits, 1);
      const useFromPermanent = 1 - useFromSubscription;
      const newSubscriptionCredits = subscriptionCredits - useFromSubscription;
      const newPermanentCredits = permanentCredits - useFromPermanent;

      try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseAnonKey) {
          console.error("Supabase env vars missing");
        } else {
          const supabase = createClient(supabaseUrl, supabaseAnonKey, {
            global: {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          });

          const { error: updateError } = await supabase
            .from("user_credits")
            .update({
              subscription_credits_remaining: newSubscriptionCredits,
              permanent_credits: newPermanentCredits,
            })
            .eq("user_id", userId);

          if (updateError) {
            console.error("Failed to deduct credit:", updateError);
          }
        }
      } catch (e) {
        console.error("Error while deducting credit:", e);
      }
    }

    return NextResponse.json({ altText });
  } catch (error) {
    console.error("OpenAI API error:", error);
    return NextResponse.json(
      { error: "OpenAI 请求失败，请稍后重试" },
      { status: 500 }
    );
  }
}
