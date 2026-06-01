'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'

function NavLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false)
  const [origin, setOrigin] = useState<'left' | 'right'>('left')

  return (
    <a
      href={href}
      className="relative text-text-primary text-[16px] leading-[20px] font-medium tracking-[1px] uppercase hover:text-accent transition-colors duration-200"
      onMouseEnter={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setOrigin(e.clientX < rect.left + rect.width / 2 ? 'left' : 'right')
        setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
      <motion.span
        className="absolute bottom-[-3px] left-0 h-[1.5px] w-full bg-accent"
        style={{ transformOrigin: origin }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      />
    </a>
  )
}

const NAV_LINKS = [
  { label: 'Обо мне', href: '#about' },
  { label: 'Портфолио', href: '#portfolio' },
  { label: 'Опыт работы', href: '#experience' },
  { label: 'Контакты', href: '#contacts' },
]

/**
 * Navigation — соответствует Figma node 138:2483
 * Логотип слева: icon-марка + "Мясникова / Анастасия" (Muller, две строки)
 * Nav-ссылки справа: uppercase, tracking 1px, Inter Medium 16px
 * Тень: nav shadow.
 * Mobile: гамбургер-меню.
 */
export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80 || y < lastY.current) {
        setVisible(true)
      } else if (y > lastY.current + 4) {
        setVisible(false)
        setMenuOpen(false)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      animate={{ y: visible ? 0 : '-100%' }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-bg-base shadow-nav w-full"
      data-node-id="138:2483"
    >
      <div className="flex items-center justify-between px-[20px] py-[20px] sm:px-[40px] lg:px-[80px] section-px">
        {/* Logo */}
        <a href="/" className="shrink-0" aria-label="На главную">
          <img src="/logo.svg" alt="Мясникова Анастасия" width={137} height={32} />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-sp-40" aria-label="Главная навигация">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </nav>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
        >
          <span className={clsx('block w-[24px] h-[2px] bg-text-primary transition-transform duration-300', menuOpen && 'translate-y-[7px] rotate-45')} />
          <span className={clsx('block w-[24px] h-[2px] bg-text-primary transition-opacity duration-300', menuOpen && 'opacity-0')} />
          <span className={clsx('block w-[24px] h-[2px] bg-text-primary transition-transform duration-300', menuOpen && '-translate-y-[7px] -rotate-45')} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden md:hidden bg-bg-base border-t border-border-default"
            aria-label="Мобильная навигация"
          >
            <div className="flex flex-col px-[20px] py-[16px] gap-[20px]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-text-primary text-[16px] leading-[20px] font-medium tracking-[1px] uppercase hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
