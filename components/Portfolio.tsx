'use client'

import { motion } from 'framer-motion'
import Button from './ui/Button'

// Figma assets — скриншоты проектов из node 280:85
const imgProject1 = 'https://www.figma.com/api/mcp/asset/6d9aed24-47b5-4956-bd1a-afd57b7dfd9c'
const imgProject2 = 'https://www.figma.com/api/mcp/asset/89967800-4783-4e1e-88d8-e7682f5a1a2d'
const imgProject3 = 'https://www.figma.com/api/mcp/asset/d1b7dda7-0f53-4a29-8489-e59b15a3e7a3'
const imgProject4 = 'https://www.figma.com/api/mcp/asset/df24a5cf-cf12-47d6-9936-e41306dc192a'

interface Project {
  id: string
  title: string
  tags: string
  year: string
  image: string
  nodeId: string
  href: string
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Внутренний корпоративный портал',
    tags: 'UI/UX · Графический дизайн',
    year: '2026',
    image: imgProject1,
    nodeId: '280:158',
    href: 'https://www.behance.net/gallery/242680715/vnutrennij-korporativnyj-portal',
  },
  {
    id: '2',
    title: 'Адвент календарь к 75-летию компании',
    tags: 'UI/UX дизайн · UI Kit',
    year: '2026',
    image: imgProject2,
    nodeId: '280:86',
    href: 'https://www.behance.net/gallery/244306845/sajt-advent-kalendar-k-75-letiju-kompanii',
  },
  {
    id: '3',
    title: 'Интернет-магазин комплектующих',
    tags: 'Web · Mobile App · UI/UX дизайн',
    year: '2025',
    image: imgProject3,
    nodeId: '280:201',
    href: 'https://www.behance.net/gallery/222308117/UiUx-dlja-internet-magazina-natjazhnyh-potolkov',
  },
  {
    id: '4',
    title: 'Целевая страница пневмоангаров',
    tags: 'Web · Landing Page',
    year: '2025',
    image: imgProject4,
    nodeId: '280:214',
    href: 'https://www.behance.net/gallery/221088773/Landing-page-for-hangar-construction',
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

/**
 * ProjectCard — соответствует Figma node 280:158
 * Карточка проекта: фоновое изображение + тег + год + заголовок + кнопка
 */
function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
        relative rounded-card overflow-hidden h-[340px]
        flex flex-col items-start justify-between
        p-[16px] shrink-0 w-full
        cursor-pointer
      "
      data-node-id={project.nodeId}
      whileHover={{ boxShadow: '0px 2px 8px 0px rgba(37,37,59,0.06)' }}
      transition={{ duration: 0.3 }}
    >
      {/* Фоновое изображение — zoom при hover */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>

      {/* Верхний тег + год */}
      <div className="relative z-10 flex items-start justify-between w-full text-text-primary text-[16px] leading-[20px] font-medium whitespace-nowrap">
        <span>{project.tags}</span>
        <span>{project.year}</span>
      </div>

      {/* Нижний блок — стеклянная подложка (Figma node 523-293) */}
      <div
        className="
          relative z-10 w-full
          flex flex-row items-center justify-between
          gap-2
          px-[16px] py-[8px]
          rounded-card
          backdrop-blur-[12px] bg-[rgba(255,255,255,0.4)]
        "
      >
        <p className="text-text-primary text-mobile-h3 md:text-tablet-h3 lg:text-h3">
          {project.title}
        </p>
        <Button variant="icon" aria-label={`Открыть проект: ${project.title}`} />
      </div>
    </motion.a>
  )
}

/**
 * Portfolio — соответствует Figma node 280:7
 * Секция: лейбл + H1 + CTA Behance + сетка 2×2 проектов
 */
export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="
        bg-bg-base w-full
        flex flex-col gap-sp-32 items-start
        px-section-x py-section-y section-px
      "
      data-node-id="280:7"
    >
      {/* Header */}
      <motion.div
        className="flex items-end justify-between gap-sp-24 w-full"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        data-node-id="280:236"
      >
        <div className="flex flex-col gap-[32px] items-start">
          <p className="text-accent text-mobile-section-label uppercase md:text-tablet-section-label lg:text-section-label">
            Портфолио
          </p>
          <h2 className="text-text-primary text-mobile-h1 md:text-tablet-h1 lg:text-h1 lg:max-w-[541px]">
            Реализованные проекты
          </h2>
        </div>
        {/* Мобильный вариант: small, короткий текст */}
        <Button
          href="https://www.behance.net/mas040500416c"
          variant="small"
          aria-label="Работы на Behance"
          className="md:hidden"
        >
          Behance
        </Button>
        {/* Планшет/десктоп вариант: primary */}
        <Button
          href="https://www.behance.net/mas040500416c"
          aria-label="Работы на Behance"
          className="hidden md:inline-flex"
        >
          Работы на Behance
        </Button>
      </motion.div>

      {/* Сетка 2×2 */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-card-gap w-full"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        data-node-id="280:85"
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  )
}
