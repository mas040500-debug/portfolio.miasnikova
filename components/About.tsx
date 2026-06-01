'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import StatCounter from './ui/StatCounter'
import Chip from './ui/Chip'

const IconPsychology = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" aria-hidden="true">
    <path d="M17.4098 17C17.4098 22.2965 21.7035 26.5902 27 26.5902C32.2965 26.5902 36.5902 22.2965 36.5902 17C36.5902 11.7035 32.2965 7.40984 27 7.40984C21.7035 7.40984 17.4098 11.7035 17.4098 17ZM12 17C12 8.71573 18.7157 2 27 2C35.2843 2 42 8.71573 42 17C42 25.2843 35.2843 32 27 32C18.7157 32 12 25.2843 12 17Z" fill="currentColor"/>
    <path d="M3 48C3 46.3431 4.34315 45 6 45C7.65685 45 9 46.3431 9 48C9 49.6569 7.65685 51 6 51C4.34315 51 3 49.6569 3 48Z" fill="currentColor"/>
    <path d="M45 48C45 46.3431 46.3431 45 48 45C49.6569 45 51 46.3431 51 48C51 49.6569 49.6569 51 48 51C46.3431 51 45 49.6569 45 48Z" fill="currentColor"/>
    <path d="M42.2939 40.5733C43.634 41.2879 44.1413 42.9539 43.4268 44.294C42.7121 45.634 41.0461 46.1413 39.7061 45.4268L27 40.1162L14.2939 45.4268C12.9539 46.1413 11.2879 45.634 10.5732 44.294C9.85872 42.9539 10.366 41.2879 11.7061 40.5733L25.7061 34.5733C26.5147 34.1421 27.4853 34.1421 28.2939 34.5733L42.2939 40.5733Z" fill="currentColor"/>
  </svg>
)

const IconProduct = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" aria-hidden="true">
    <path d="M22.575 9.54643C22.575 8.4103 21.654 7.48929 20.5179 7.48929H9.54643C8.4103 7.48929 7.48929 8.4103 7.48929 9.54643V20.5179C7.48929 21.654 8.4103 22.575 9.54643 22.575H20.5179C21.654 22.575 22.575 21.654 22.575 20.5179V9.54643ZM26.6893 20.5179C26.6893 23.9262 23.9262 26.6893 20.5179 26.6893H9.54643C6.13804 26.6893 3.375 23.9262 3.375 20.5179V9.54643C3.375 6.13804 6.13804 3.375 9.54643 3.375H20.5179C23.9262 3.375 26.6893 6.13804 26.6893 9.54643V20.5179Z" fill="currentColor"/>
    <path d="M51.375 9.54643V20.5179C51.375 23.9262 48.612 26.6893 45.2036 26.6893V22.575C46.3397 22.575 47.2607 21.654 47.2607 20.5179V9.54643C47.2607 8.4103 46.3397 7.48929 45.2036 7.48929L34.2321 7.48929C33.096 7.48929 32.175 8.4103 32.175 9.54643L28.0607 9.54643C28.0607 6.13804 30.8238 3.375 34.2321 3.375L45.2036 3.375C48.612 3.375 51.375 6.13804 51.375 9.54643Z" fill="currentColor"/>
    <path d="M22.575 34.2321C22.575 33.096 21.654 32.175 20.5179 32.175H9.54643C8.4103 32.175 7.48929 33.096 7.48929 34.2321V45.2036C7.48929 46.3397 8.4103 47.2607 9.54643 47.2607H20.5179C21.654 47.2607 22.575 46.3397 22.575 45.2036V34.2321ZM26.6893 45.2036C26.6893 48.612 23.9262 51.375 20.5179 51.375H9.54643C6.13804 51.375 3.375 48.612 3.375 45.2036V34.2321C3.375 30.8238 6.13804 28.0607 9.54643 28.0607H20.5179C23.9262 28.0607 26.6893 30.8238 26.6893 34.2321V45.2036Z" fill="currentColor"/>
    <path d="M47.2607 34.2321C47.2607 33.096 46.3397 32.175 45.2036 32.175H34.2321C33.096 32.175 32.175 33.096 32.175 34.2321V45.2036C32.175 46.3397 33.096 47.2607 34.2321 47.2607H45.2036C46.3397 47.2607 47.2607 46.3397 47.2607 45.2036V34.2321ZM51.375 45.2036C51.375 48.612 48.612 51.375 45.2036 51.375H34.2321C30.8238 51.375 28.0607 48.612 28.0607 45.2036V34.2321C28.0607 30.8238 30.8238 28.0607 34.2321 28.0607H45.2036C48.612 28.0607 51.375 30.8238 51.375 34.2321V45.2036Z" fill="currentColor"/>
  </svg>
)

const IconSystems = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" aria-hidden="true">
    <path d="M13.6667 26.5C13.6667 29.4685 11.2789 31.875 8.33333 31.875C5.38781 31.875 3 29.4685 3 26.5C3 23.5315 5.38781 21.125 8.33333 21.125C11.2789 21.125 13.6667 23.5315 13.6667 26.5Z" fill="currentColor"/>
    <path d="M48.3333 7.6875C48.3333 9.17177 47.1394 10.375 45.6667 10.375C44.1939 10.375 43 9.17177 43 7.6875C43 6.20323 44.1939 5 45.6667 5C47.1394 5 48.3333 6.20323 48.3333 7.6875Z" fill="currentColor"/>
    <path d="M48.3333 45.3125C48.3333 46.7968 47.1394 48 45.6667 48C44.1939 48 43 46.7968 43 45.3125C43 43.8282 44.1939 42.625 45.6667 42.625C47.1394 42.625 48.3333 43.8282 48.3333 45.3125Z" fill="currentColor"/>
    <path d="M51 26.5C51 27.9843 49.8061 29.1875 48.3333 29.1875C46.8606 29.1875 45.6667 27.9843 45.6667 26.5C45.6667 25.0157 46.8606 23.8125 48.3333 23.8125C49.8061 23.8125 51 25.0157 51 26.5Z" fill="currentColor"/>
    <path d="M23.8151 42.625V28.5156H17.6667C16.5621 28.5156 15.6667 27.6132 15.6667 26.5C15.6667 25.3868 16.5621 24.4844 17.6667 24.4844H23.8151V10.375C23.8151 7.77753 25.9044 5.67188 28.4818 5.67188H37.6667C38.7712 5.67188 39.6667 6.5743 39.6667 7.6875C39.6667 8.8007 38.7712 9.70312 37.6667 9.70312H28.4818C28.1136 9.70312 27.8151 10.0039 27.8151 10.375V24.4844H41.6667C42.7712 24.4844 43.6667 25.3868 43.6667 26.5C43.6667 27.6132 42.7712 28.5156 41.6667 28.5156H27.8151V42.625C27.8151 42.9961 28.1136 43.2969 28.4818 43.2969H37.6667C38.7712 43.2969 39.6667 44.1993 39.6667 45.3125C39.6667 46.4257 38.7712 47.3281 37.6667 47.3281H28.4818C25.9044 47.3281 23.8151 45.2225 23.8151 42.625Z" fill="currentColor"/>
  </svg>
)

const IconDevelopment = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" aria-hidden="true">
    <path d="M28.9216 4.61772C29.1626 3.50788 30.2505 2.80537 31.3526 3.04806C32.4546 3.29084 33.1521 4.38646 32.9112 5.4963L23.3787 49.3824C23.1376 50.4922 22.0497 51.1948 20.9477 50.9521C19.8457 50.7093 19.1481 49.6137 19.3891 48.5038L28.9216 4.61772ZM14.4925 3.60253C15.2902 2.79916 16.5833 2.79916 17.381 3.60253C18.1787 4.4059 18.1787 5.70811 17.381 6.51148L7.93098 16.0285L17.381 25.5456C18.1787 26.349 18.1787 27.6512 17.381 28.4545C16.5833 29.2579 15.2902 29.2579 14.4925 28.4545L3.59828 17.483C2.80057 16.6796 2.80057 15.3774 3.59828 14.5741L14.4925 3.60253Z" fill="currentColor"/>
    <path d="M46.8837 35.752C47.0303 35.08 46.601 34.3348 45.8105 34.159L36.87 32.1758C36.0795 32.0011 35.3788 32.4955 35.2315 33.1673L33.3057 41.9723C33.1588 42.6444 33.5885 43.3893 34.379 43.5654L43.3195 45.5486C44.1104 45.7236 44.811 45.2293 44.958 44.5571L46.8837 35.752ZM48.9477 45.4421C48.2972 48.4166 45.3516 50.2118 42.4407 49.5666L33.5002 47.5834C30.5897 46.9371 28.6655 44.0617 29.316 41.0873L31.2418 32.2822C31.8926 29.3083 34.8382 27.5128 37.7488 28.1578L46.6893 30.1409C49.5997 30.787 51.5236 33.6627 50.8734 36.637L48.9477 45.4421Z" fill="currentColor"/>
  </svg>
)

const TOOLS = ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Tilda', 'Основы HTML и CSS', 'Claude Code']

const EDUCATION = [
  {
    title: 'РГГУ — Экономика и бухгалтерский учёт',
    period: '2016 - 2020',
  },
  {
    title: 'МГПУ — Педагог-психолог',
    period: 'Бакалавр · 2020 - 2025',
  },
  {
    title: 'Онлайн-курсы Geekbrains — Веб-дизайнер',
    period: 'Профессиональная подготовка · 2021',
  },
  {
    title: 'Курсы & Сертификаты',
    period:
      'Adobe Illustrator · Adobe Photoshop · Figma · Основы веб-дизайна · Основы графического дизайна · Продуктовый дизайн',
    isMultiline: true,
  },
]

const SKILLS = [
  {
    title: 'Психология как основа UX',
    description: 'Диплом педагога-психолога позволяет мне понимать пользовательское поведение, мотивацию и когнитивные модели',
    Icon: IconPsychology,
    nodeId: '378:457',
  },
  {
    title: 'Продуктовое мышление',
    description: 'Каждое UX-решение обосновано исследованием и направлено на достижение бизнес-цели',
    Icon: IconProduct,
    nodeId: '378:468',
  },
  {
    title: 'Системный подход',
    description: 'Создаю UI Kit и дизайн-системы, которые позволяют работать последовательно и масштабировать продукт без хаоса',
    Icon: IconSystems,
    nodeId: '378:478',
  },
  {
    title: 'Коллаборация с разработкой',
    description: 'Понимаю технические ограничения и активно взаимодействую с frontend-командой',
    Icon: IconDevelopment,
    nodeId: '378:488',
  },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

function SkillCard({ skill }: { skill: { title: string; description: string; Icon: () => JSX.Element; nodeId: string } }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="rounded-card flex flex-col items-center p-[24px] gap-[24px] cursor-default"
      style={{ border: '0.8px solid rgba(37,37,59,0.07)' }}
      animate={{ backgroundColor: hovered ? '#f2f2f2' : '#f7f7f5' }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-node-id={skill.nodeId}
    >
      <motion.div
        animate={
          hovered
            ? { y: [0, -7, 0], color: '#579ce5' }
            : { y: 0, color: '#BDD5F3' }
        }
        transition={
          hovered
            ? { y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }, color: { duration: 0.3 } }
            : { duration: 0.4 }
        }
      >
        <skill.Icon />
      </motion.div>

      <div className="flex flex-col gap-[8px] items-start w-full">
        <p className="text-text-primary text-[16px] leading-[20px] font-medium">{skill.title}</p>
        <p className="text-text-secondary text-[16px] leading-[20px] font-medium w-full">{skill.description}</p>
      </div>
    </motion.div>
  )
}

/**
 * About — соответствует Figma node 138:2545
 * Левая часть: лейбл + H2 + описание + StatCounters
 * Правая часть: EducationCard
 * Снизу: ToolChips + SkillCards (grid 1→2→4 колонки)
 */
export default function About() {
  return (
    <section
      id="about"
      className="
        bg-bg-base w-full
        flex flex-col gap-sp-60 items-start
        px-section-x py-section-y section-px
      "
      data-node-id="138:2545"
    >
      {/* Верхний блок: биография + образование */}
      <motion.div
        className="flex flex-col md:flex-row items-start w-full gap-sp-40"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {/* Левая часть */}
        <div className="flex flex-col gap-sp-32 items-start w-full md:flex-1 md:min-w-0">
          {/* Section label */}
          <p className="text-accent text-mobile-section-label uppercase md:text-tablet-section-label lg:text-section-label">
            Обо мне
          </p>
          {/* H2 */}
          <h2 className="text-text-primary text-mobile-h1 md:text-tablet-h1 md:max-w-none lg:text-h1 lg:max-w-[541px]">
            Веду проекты от гипотезы до релиза
          </h2>
          {/* Описание */}
          <p className="text-text-primary text-mobile-body max-w-[575px] md:text-tablet-body lg:text-body">
            Провожу исследования, анализирую продуктовые метрики, проектирую
            пользовательские сценарии, собираю прототипы и дизайн-системы. Работаю с
            задачами разного масштаба и уровня сложности.
          </p>
          {/* Счётчики */}
          <div className="flex flex-wrap items-stretch gap-[16px] w-full" data-node-id="138:2553">
            <StatCounter value={4} suffix="+" label="Года в дизайне" />
            <StatCounter value={30} suffix="+" label="Запущенных проектов" />
            <StatCounter value={10} suffix="+" label="Проведенных исследований" />
          </div>
        </div>

        {/* Правая часть — EducationCard */}
        <div
          className="
            bg-bg-card rounded-card p-card-padding
            flex flex-col gap-sp-24 items-start
            w-full md:flex-1 md:min-w-0 md:self-end
          "
          data-node-id="138:2563"
        >
          <p className="text-text-primary text-mobile-section-label uppercase md:text-tablet-section-label lg:text-section-label">
            Образование
          </p>
          <div className="flex flex-col gap-sp-16 items-start w-full">
            {EDUCATION.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-[16px] items-start w-full">
                <div className="flex flex-col gap-[4px] items-start">
                  <p className="text-text-primary text-[16px] leading-[20px] font-medium">
                    {item.title}
                  </p>
                  <p
                    className={`text-[14px] leading-[18px] font-normal ${
                      item.isMultiline ? 'text-text-secondary' : 'text-text-placeholder'
                    }`}
                  >
                    {item.period}
                  </p>
                </div>
                {idx < EDUCATION.length - 1 && (
                  <div className="w-full h-px bg-text-primary opacity-[0.14]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Инструменты и технологии */}
      <motion.div
        className="flex flex-col gap-[24px] items-start w-full"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        data-node-id="138:2587"
      >
        <h3 className="text-text-primary text-mobile-h3 md:text-tablet-h3 lg:text-h3">
          Инструменты и технологии
        </h3>
        <div className="flex flex-wrap gap-[20px] items-start" data-node-id="138:2589">
          {TOOLS.map((tool) => (
            <Chip key={tool} label={tool} />
          ))}
        </div>
      </motion.div>

      {/* Профессиональные навыки */}
      <motion.div
        className="flex flex-col gap-[16px] items-start w-full"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        data-node-id="138:2608"
      >
        <h3 className="text-text-primary text-mobile-h3 md:text-tablet-h3 lg:text-h3">
          Профессиональные навыки
        </h3>

        {/* Grid: 1 col → 2 col (sm) → 4 col (lg) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] w-full">
          {SKILLS.map((skill) => (
            <SkillCard key={skill.nodeId} skill={skill} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
