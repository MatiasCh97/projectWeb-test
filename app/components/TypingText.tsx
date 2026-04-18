"use client"

import { useEffect, useState } from "react"

export default function TypingText() {
  const text = "Apps y APIs."
  const [displayed, setDisplayed] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    let timeout: NodeJS.Timeout

    if (!isDeleting) {
      // ✍️ Escribiendo
      if (index < text.length) {
        timeout = setTimeout(() => {
          setDisplayed(text.slice(0, index + 1))
          setIndex(index + 1)
        }, 110)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, 1400)
      }
    } else {
      // 🧹 Borrando
      if (index > 0) {
        timeout = setTimeout(() => {
          setDisplayed(text.slice(0, index - 1))
          setIndex(index - 1)
        }, 60)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false)
          setIndex(0)
        }, 500)
      }
    }

    return () => clearTimeout(timeout)
  }, [index, isDeleting, text])

  return (
    <span className="inline-block">
      {displayed}
      <span className="ml-1 blink text-gray-300">|</span>
    </span>
  )
}