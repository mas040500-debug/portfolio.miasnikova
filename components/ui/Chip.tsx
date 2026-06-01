import clsx from 'clsx'

interface ChipProps {
  label: string
  className?: string
}

/**
 * Chip — соответствует Figma node 301:20
 * Pill-форма, белый фон, border chip, padding 16x8
 */
export default function Chip({ label, className }: ChipProps) {
  return (
    <div
      className={clsx(
        'inline-flex items-center justify-center',
        'bg-bg-base hover:bg-bg-card border border-border-chip',
        'px-chip-x py-chip-y rounded-chip',
        'text-text-primary text-mobile-body md:text-tablet-body lg:text-body font-normal',
        'whitespace-nowrap shrink-0',
        'transition-colors duration-200',
        className
      )}
    >
      {label}
    </div>
  )
}
