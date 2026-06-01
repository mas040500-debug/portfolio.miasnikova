'use client'

import clsx from 'clsx'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'icon' | 'small'

interface ButtonProps {
  children?: ReactNode
  variant?: ButtonVariant
  href?: string
  onClick?: () => void
  className?: string
  'aria-label'?: string
}

/**
 * Button — соответствует Figma node 303:4
 * Variants:
 *   primary — текстовая кнопка с фоном accent, padding 30x16, radius 10px
 *   icon    — круглая кнопка-иконка (arrow), padding 12px, radius chip (100px)
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 select-none'

  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-accent hover:bg-[#3e85d1] active:bg-[#2d6eb7] text-white font-medium text-mobile-btn md:text-tablet-btn lg:text-btn rounded-button px-btn-x py-btn-y',
    icon: 'bg-accent hover:bg-[#3e85d1] active:bg-[#2d6eb7] text-white rounded-chip p-[12px] shrink-0',
    small:
      'bg-accent hover:bg-[#3e85d1] active:bg-[#2d6eb7] text-white font-medium text-mobile-btn rounded-button px-[20px] py-[12px]',
  }

  const classes = clsx(base, variants[variant], className)

  const content =
    variant === 'icon' ? (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4 12L12 4M12 4H6M12 4V10"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : (
      children
    )

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  )
}
