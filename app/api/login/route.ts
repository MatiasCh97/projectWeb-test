import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { email, password, token } = await req.json()

  // 🔥 validar captcha
  const verify = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    }
  )

  const data = await verify.json()

  if (!data.success || data.score < 0.5) {
    return NextResponse.json({ error: "Captcha inválido" }, { status: 400 })
  }

  // 👉 acá tu login real
  return NextResponse.json({ ok: true })
}