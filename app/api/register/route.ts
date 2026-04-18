import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { name, email, password, token, action } = await req.json()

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

  // 🔥 VALIDACIONES IMPORTANTES
  if (!data.success) {
    return NextResponse.json({ error: "Captcha inválido" }, { status: 400 })
  }

  if (data.action !== "register") {
    return NextResponse.json({ error: "Acción inválida" }, { status: 400 })
  }

  if (data.score < 0.5) {
    return NextResponse.json({ error: "Actividad sospechosa" }, { status: 400 })
  }

  // 👉 acá guardás el usuario (DB)
  return NextResponse.json({ ok: true })
}