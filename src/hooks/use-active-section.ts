"use client"

import { useEffect, useState } from "react"

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0])

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const firstId = elements[0].id
    const lastId = elements[elements.length - 1].id

    const update = (id: string) => {
      setActive(id)
      const hash = `#${id}`
      if (window.location.hash !== hash) {
        window.history.replaceState(null, "", hash)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) update(entry.target.id)
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )

    for (const el of elements) observer.observe(el)

    const onScroll = () => {
      if (window.scrollY < 50) {
        update(firstId)
        return
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 2
      if (atBottom) update(lastId)
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [ids])

  return active
}
