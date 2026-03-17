import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { condition } = await req.json();

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-haiku-20240307",
        max_tokens: 400,
        messages: [
          {
            role: "user",
            content: `Provide patient-friendly education for the condition "${condition}".

Return the answer using this structure:

Condition Overview:
Symptoms:
Lifestyle Recommendations:
When to See a Doctor:
Medical Disclaimer:

Keep the language simple and understandable.`,
          },
        ],
      }),
    });

    const data = await response.json();

    // Safety check
    if (!data?.content) {
      console.error("Claude API error:", data);
      return NextResponse.json({
        result: "AI response failed. Check server logs.",
      });
    }

    return NextResponse.json({
      result: data.content[0].text,
    });

  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json({
      result: "Server error occurred.",
    });
  }
}