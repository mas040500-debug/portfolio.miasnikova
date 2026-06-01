'use client'

import { motion } from 'framer-motion'

// Теги из Figma node 138:2512
const TAGS = [
  'B2B',
  'B2C',
  'E-commerce',
  'Enterprise',
  'Digital Services',
  'Dashboard UX',
  'Веб-платформы',
  'Корпоративные сервисы',
  'Лендинги',
  'SaaS',
]

/**
 * MarqueeSection — соответствует Figma node 138:2512
 * Бесконечная горизонтальная прокрутка тегов.
 * Фон bg-card, border top/bottom.
 * Разделители — точки accent.
 */
export default function MarqueeSection() {
  // Дублируем теги для seamless loop
  const doubled = [...TAGS, ...TAGS]

  return (
    <section
      className="
        bg-bg-card border-t border-b border-border-default
        py-[16px] w-full overflow-hidden
      "
      aria-label="Направления работы"
      data-node-id="138:2512"
    >
      <motion.div
        className="flex items-center whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 28,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {doubled.map((tag, i) => (
          <span key={`${tag}-${i}`} className="flex items-center">
            <span className="px-[16px] text-text-primary text-mobile-marquee md:text-tablet-marquee lg:text-marquee uppercase">
              {tag}
            </span>
            <span
              className="w-[3.5px] h-[3.5px] rounded-full bg-text-primary shrink-0"
              aria-hidden="true"
            />
          </span>
        ))}
      </motion.div>
    </section>
  )
}
