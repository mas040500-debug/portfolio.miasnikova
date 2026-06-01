'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'

interface StatCounterProps {
  value: number
  suffix?: string
  label: string
}

/**
 * StatCounter — соответствует Figma node 138:2553
 * Анимирует число от 0 до value при попадании в viewport.
 */
export default function StatCounter({ value, suffix = '', label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [isInView, value])

  return (
    <div
      ref={ref}
      className="border border-border-default rounded-button p-sp-20 flex flex-col gap-[4px] items-start flex-1 min-w-[150px]"
    >
      <span className="text-accent text-mobile-stat md:text-tablet-stat lg:text-stat">
        {display}{suffix}
      </span>
      <span className="text-text-primary text-mobile-label md:text-tablet-label lg:text-label">
        {label}
      </span>
    </div>
  )
}
