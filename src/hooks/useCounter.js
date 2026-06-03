import { useEffect, useState } from 'react'

export function useCounter(target, { duration = 1600, inView } = {}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = null

    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
      else setValue(target)
    }

    requestAnimationFrame(step)
  }, [inView, target, duration])

  return value
}
