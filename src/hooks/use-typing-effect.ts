"use client"

import { useEffect, useState } from "react"

export function useTypingEffect(text: string, speed = 120) {
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    let index = 0

    const interval = setInterval(() => {
      index++
      setDisplayedText(text.slice(0, index))

      if (index >= text.length) {
        clearInterval(interval)
        setIsTyping(false)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  return { displayedText, isTyping }
}
