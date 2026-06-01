'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import StatusBadge from './ui/StatusBadge'
import Button from './ui/Button'

// Figma asset — профильное фото (node 138:2504)
const imgProfileImage =
  'https://www.figma.com/api/mcp/asset/8386725c-35b5-49d3-a6bb-8a4c4f44f8f7'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
}

function useTiltGlobal(active: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const [glare, setGlare] = useState({ x: 50, y: 50 })

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const rotateX = useSpring(useTransform(rawY, [-1, 1], [7, -7]), {
    stiffness: 70, damping: 22,
  })
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-7, 7]), {
    stiffness: 70, damping: 22,
  })

  useEffect(() => {
    if (!active) {
      rawX.set(0)
      rawY.set(0)
      return
    }
    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
      if (ref.current) {
        const r = ref.current.getBoundingClientRect()
        setGlare({
          x: Math.max(5, Math.min(95, 50 + ((e.clientX - (r.left + r.width / 2)) / r.width) * 100)),
          y: Math.max(5, Math.min(95, 50 + ((e.clientY - (r.top + r.height / 2)) / r.height) * 100)),
        })
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [active, rawX, rawY])

  return { ref, rotateX, rotateY, glare }
}

function ProfileCard() {
  const [active, setActive] = useState(true)
  const { ref, rotateX, rotateY, glare } = useTiltGlobal(active)

  const cardContent = (
    <>
      {/* Фото */}
      <div className="flex-1 w-full min-h-0 rounded-card overflow-hidden">
        <img
          src={imgProfileImage}
          alt="Анастасия Мясникова"
          className="w-full h-full object-cover rounded-card"
          style={{ display: 'block' }}
        />
      </div>

      {/* Имя + должность + кнопка */}
      <div className="flex flex-row items-end justify-between shrink-0">
        <div className="flex flex-col gap-[8px] lg:gap-[16px]">
          <p className="text-text-primary text-[16px] leading-[20px] font-bold italic md:text-tablet-h1 lg:text-[32px] lg:leading-[36px]">
            Анастасия Мясникова
          </p>
          <div className="flex items-center gap-[12px] lg:gap-[16px]">
            <span className="text-text-primary text-[16px] leading-[22px] font-normal md:text-tablet-body-large lg:text-[20px] lg:leading-[24px] lg:tracking-[0.2px] whitespace-nowrap">
              Продуктовый
            </span>
            <span className="w-[2px] h-[18px] lg:h-[21px] bg-accent shrink-0" aria-hidden="true" />
            <span className="text-text-primary text-[16px] leading-[22px] font-normal md:text-tablet-body-large lg:text-[20px] lg:leading-[24px] lg:tracking-[0.2px] whitespace-nowrap">
              UI/UX Дизайнер
            </span>
          </div>
        </div>
        <Button variant="icon" aria-label="Скачать резюме" href="/resume.pdf" />
      </div>
    </>
  )

  return (
    <>
      {/* Mobile (без tilt) */}
      <motion.div
        className="relative flex flex-col overflow-hidden flex-1 rounded-card border border-border-default p-4 gap-4 md:hidden"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.15}
      >
        {cardContent}
      </motion.div>

      {/* Desktop (с tilt + glare) */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.15}
        className="hidden md:block md:flex-1 md:min-w-0 md:h-[600px] lg:h-[693px]"
        style={{ perspective: '900px' }}
      >
        <motion.div
          ref={ref}
          onMouseEnter={() => setActive(false)}
          onMouseLeave={() => setActive(true)}
          whileHover={{ scale: 1.01 }}
          transition={{ scale: { duration: 0.4, ease: 'easeOut' } }}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative flex flex-col overflow-hidden w-full h-full rounded-card border border-border-default p-[20px] gap-[20px] lg:p-[40px] lg:gap-[30px] shadow-card"
        >
          {cardContent}

          {/* Glare — следует за мышью по экрану */}
          <div
            className="absolute inset-0 rounded-card pointer-events-none overflow-hidden"
            style={{
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 40%, transparent 65%)`,
            }}
          />
        </motion.div>
      </motion.div>
    </>
  )
}

/**
 * Hero — соответствует Figma node 138:2497
 *
 * Mobile  (0–767px):   flex-col, h-[574px], px-4, py-[30px], gap-[30px]
 *                      StatusBadge СКРЫТ, CTA СКРЫТА, ProfileCard ПОКАЗАН (flex-1)
 *
 * Tablet  (768–1023px): flex-col, h-auto, px-[40px], py-[40px], gap-[40px]
 *                       StatusBadge ПОКАЗАН, CTA ПОКАЗАНА, ProfileCard СКРЫТ
 *
 * Desktop (1024px+):   flex-row, h-auto, px-[80px], py-[60px], gap-[126px]
 *                       Left col flex-1, ProfileCard flex-1 (equal widths)
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="
        bg-bg-base w-full flex flex-col
        h-[574px] px-4 py-[30px] gap-[30px]
        md:h-auto md:flex-row md:items-center md:px-[40px] md:py-[40px] md:gap-[16px]
        lg:flex-row lg:items-center lg:h-auto lg:px-[80px] lg:py-[60px] lg:gap-[126px]
        section-px
      "
      data-node-id="138:2497"
    >
      {/* ── Left / Main column ── */}
      <div
        className="
          flex flex-col gap-[16px]
          md:flex-1 md:min-w-0 md:gap-[40px]
          lg:gap-[80px]
        "
      >
        {/* StatusBadge: скрыт на mobile, показан на tablet + desktop */}
        <motion.div
          className="hidden md:block"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <StatusBadge text="Открыта к проектам" />
        </motion.div>

        {/* Заголовок + описание + CTA */}
        <div
          className="
            flex flex-col gap-[16px]
            md:gap-[40px]
            lg:gap-[60px]
          "
        >
          {/* Name Container */}
          <motion.div
            className="flex flex-col gap-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <h1
              className="
                text-mobile-hero italic
                md:text-tablet-hero
                lg:text-hero
              "
            >
              <span className="text-accent">Проектирую цифровые продукты</span>
              <span className="text-text-primary"> которые решают бизнес-задачи</span>
            </h1>
            <p
              className="
                text-text-primary text-[14px] leading-[21px] font-normal
                md:text-tablet-body
                lg:text-body
              "
            >
              Выстраиваю логику взаимодействия вместо статичных макетов. Работаю на
              стыке UX, визуального дизайна и продуктового мышления.
            </p>
          </motion.div>

          {/* CTA: скрыта на mobile, показана на tablet + desktop */}
          <motion.div
            className="hidden md:block"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.25}
          >
            <Button href="#portfolio">Смотреть работы</Button>
          </motion.div>
        </div>
      </div>

      {/* ── ProfileCard: показана на mobile, tablet и desktop ── */}
      {/* Wrapper для perspective (3D-контейнер) */}
      <ProfileCard />
    </section>
  )
}
