import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { title, price } = await req.json()

    const response = await fetch(
      "https://api.mercadopago.com/checkout/preferences",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          items: [
            {
              title,
              quantity: 1,
              currency_id: "ARS",
              unit_price: Number(price),
            },
          ],
        }),
      }
    )

    const data = await response.json()

    // 🔥 MOSTRAR ERROR REAL
    console.log("MP RESPONSE:", data)

    if (!response.ok) {
      return NextResponse.json(
        { error: data },
        { status: 400 }
      )
    }

    return NextResponse.json({ url: data.init_point })

  } catch (error) {
    console.error("ERROR:", error)
    return NextResponse.json(
      { error: "Error en el servidor" },
      { status: 500 }
    )
  }
}