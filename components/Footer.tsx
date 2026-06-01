'use client'

export default function Footer() {
  return (
    <footer className="bg-bg-base w-full flex flex-col">
      <div className="w-full h-px bg-border-default" />
      <div
        className="
          flex flex-col sm:flex-row justify-between items-start sm:items-center
          gap-[12px] sm:gap-0
          px-[20px] sm:px-[40px] lg:px-[80px] section-px
          py-[24px]
          w-full
        "
      >
        <p className="text-text-secondary text-[14px] leading-[18px] font-normal">
          © 2026 Анастасия Мясникова
        </p>
        <nav className="flex flex-row gap-[40px] items-center">
          <a
            href="#about"
            className="text-text-primary text-[14px] leading-[18px] font-normal hover:text-accent transition-colors duration-200"
          >
            Обо мне
          </a>
          <a
            href="#portfolio"
            className="text-text-primary text-[14px] leading-[18px] font-normal hover:text-accent transition-colors duration-200"
          >
            Портфолио
          </a>
          <a
            href="#experience"
            className="text-text-primary text-[14px] leading-[18px] font-normal hover:text-accent transition-colors duration-200"
          >
            Опыт работы
          </a>
        </nav>
      </div>
    </footer>
  )
}
