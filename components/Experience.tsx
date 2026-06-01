'use client'

import { motion } from 'framer-motion'

interface ExperienceCardData {
  dateRange: string
  duration: string
  company: string
  companyType: string
  companyTypeFontSize: 'body' | 'label'
  role: string
  achievementText: string
  skills: string[]
  isActive: boolean
}

const EXPERIENCE: ExperienceCardData[] = [
  {
    dateRange: '05.2025 — 02.2026',
    duration: '9 месяцев',
    company: 'ГАУ ИНСТИТУТ ГЕНПЛАНА МОСКВЫ',
    companyType: 'Государственная организация',
    companyTypeFontSize: 'body',
    role: 'Старший графический дизайнер интерфейсов',
    achievementText:
      'Построила дизайн-систему с нуля: токены и компонентная библиотека ускорили запуск новых разделов на 30% и убрали визуальный разнобой между продуктами. Работала над государственным проектом по проектированию сервиса для отслеживания реализованных и строящихся объектов. Запустила 5+ разделов корпоративного портала, которыми пользуются 200+ человек. Договорилась с фронтенд-командой о процессе дизайн-ревью и количество правочных итераций сократилось на 25%. Адаптировала фирменный стиль под цифровую среду и собрала библиотеку промо-материалов для единой визуальной коммуникации.',
    skills: [
      'Разработка дизайн-систем',
      'Дизайн-токены',
      'Дизайн-ревью',
      'UX-исследования',
      'User flows',
      'Генеративные нейросети',
    ],
    isActive: true,
  },
  {
    dateRange: '02.2023 — 05.2025',
    duration: '2 года 3 месяца',
    company: 'Румэксперт',
    companyType: 'Розничная торговля · Стройматериалы',
    companyTypeFontSize: 'label',
    role: 'UX/UI дизайнер',
    achievementText:
      'Реализовала редизайн корпоративного сайта, увеличив среднее время на сайте на 20% по данным Яндекс.Метрики. Оптимизировала структуру каталога и логику поиска, что повысило конверсию в заявку на 10%. Создала масштабируемый UI Kit, сократив время на разработку новых страниц и запуск промо-акций. Провела UX-исследование (интервью + поведенческая аналитика), выявила узкие места в сценарии покупки и внедрила улучшенный пользовательский путь. Разработала адаптивные макеты по принципу Mobile First, обеспечив корректное отображение на всех устройствах.',
    skills: [
      'UX-исследования',
      'Юзабилити-тестирование',
      'CJM и персоны',
      'UCD / Design Thinking',
      'User flows',
      'Формулирование гипотез',
    ],
    isActive: false,
  },
  {
    dateRange: '08.2021 — 08.2022',
    duration: '1 год',
    company: 'Roomgram',
    companyType: 'IT · Интернет-компания',
    companyTypeFontSize: 'label',
    role: 'Веб-дизайнер',
    achievementText:
      'Создала 30+ лендингов и посадочных страниц, что увеличило вовлечённость пользователей и конверсию трафика. Разработала визуальные креативы для социальных сетей, обеспечив рост вовлечённости аудитории по данным Business Manager. Систематизировала компоненты интерфейса и подготовила гайдлайны для разработчиков, что обеспечило визуальное единство продукта.',
    skills: [
      'Графический дизайн',
      'Генеративные нейросети',
      'Фирменный стиль',
      'Иллюстрация',
    ],
    isActive: false,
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

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        bg-bg-base w-full
        flex flex-col gap-sp-40 items-start
        px-section-x py-section-y section-px
      "
    >
      <motion.div
        className="flex flex-col gap-sp-32 items-start"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="text-accent text-mobile-section-label uppercase md:text-tablet-section-label lg:text-section-label">
          ОПЫТ РАБОТЫ
        </p>
        <h2 className="text-text-primary text-mobile-h1 md:text-tablet-h1 lg:text-h1">
          Карьерный путь
        </h2>
      </motion.div>

      <div className="flex flex-col gap-[16px] items-start w-full">
        {EXPERIENCE.map((card, idx) => (
          <motion.div
            key={idx}
            className="
              bg-bg-base rounded-card w-full
              flex flex-col lg:flex-row gap-sp-40 p-card-padding lg:p-sp-40
              border border-border-default
              transition duration-200 ease-out
              hover:shadow-card
            "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, delay: idx * 0.1, ease: 'easeOut' },
            }}
            viewport={{ once: true, margin: '-80px' }}
          >
            {/* Left column */}
            <div className="flex flex-col gap-sp-24 items-start lg:w-[305px] lg:shrink-0 w-full">
              {/* Date block */}
              <div className="flex flex-row gap-[24px] items-center">
                <span className="text-text-secondary text-[14px] leading-[18px] font-normal whitespace-nowrap">
                  {card.dateRange}
                </span>
                <div className="bg-bg-card border border-border-default rounded-chip px-[16px] py-[8px]">
                  <span className="text-accent text-[14px] leading-[18px] font-normal whitespace-nowrap">
                    {card.duration}
                  </span>
                </div>
              </div>

              {/* Company block */}
              <div className="flex flex-col gap-[16px] items-start">
                <p className="text-text-primary text-mobile-h3 md:text-tablet-h3 lg:text-h3">
                  {card.company}
                </p>
                {card.companyTypeFontSize === 'body' ? (
                  <p className="text-text-secondary text-[16px] leading-[22px] font-normal">
                    {card.companyType}
                  </p>
                ) : (
                  <p className="text-text-secondary text-[14px] leading-[18px] font-normal">
                    {card.companyType}
                  </p>
                )}
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-sp-24 items-start flex-1 min-w-0">
              <p className="text-text-primary text-[24px] leading-[34px] font-medium">
                {card.role}
              </p>
              <p className="text-text-primary text-[14px] leading-[18px] font-normal">
                {card.achievementText}
              </p>
              <div className="w-full h-px bg-border-default" />
              <div className="flex flex-wrap gap-[16px]">
                {card.skills.map((skill) => (
                  <div
                    key={skill}
                    className="bg-bg-base hover:bg-bg-card transition-colors duration-200 rounded-chip px-[16px] py-[8px] cursor-default"
                    style={{ border: '1px solid rgba(37,37,59,0.1)' }}
                  >
                    <span className="text-text-primary text-[16px] leading-[22px] font-normal whitespace-nowrap">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
