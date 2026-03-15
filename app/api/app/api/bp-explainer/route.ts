import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { systolic, diastolic } = await req.json()

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: "claude-3-haiku-20240307",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: `Explain what a blood pressure reading of ${systolic}/${diastolic} means for a patient.

Include:
- What category it falls into (normal, elevated, stage 1 hypertension, etc.)
- Possible health risks
- Lifestyle recommendations
- When to see a doctor

Use simple patient-friendly language and include a short disclaimer.`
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