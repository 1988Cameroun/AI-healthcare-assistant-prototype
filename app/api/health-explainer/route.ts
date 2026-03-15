import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { condition } = await req.json()

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: "claude-3-haiku-20240307",
      max_tokens: 400,
      messages: [
        {
          role: "user",
          content: `Provide patient-friendly education for the condition "${condition}" using the following structure:

Condition Overview:
Symptoms:
Lifestyle Recommendations:
When to See a Doctor:

Keep the language simple and understandable for patients. Include a short medical disclaimer at the end.`
        }
      ]
    })
  })

  const data: any = await response.json()

  if (!data.content) {
    console.error("Claude API error:", data)

    return NextResponse.json({
      result: "AI response failed. Check server logs."
    })
  }

  return NextResponse.json({
    result: data.content[0].text
  })
}