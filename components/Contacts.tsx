'use client'

import { motion } from 'framer-motion'

const iconCls = 'transition-colors duration-200 fill-[#25253b] group-hover:fill-[#579ce5]'
const bgCls   = 'transition-colors duration-200 fill-white group-hover:fill-[#f7f7f5]'

function IconBehance() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g clipPath="url(#clip-behance)">
        <rect width="32" height="32" rx="16" className={bgCls} />
        <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="none" stroke="#25253B" strokeOpacity="0.1" />
        <path fillRule="evenodd" clipRule="evenodd" d="M15.9909 20.2913C15.7704 20.6655 15.4973 20.9801 15.1694 21.2351C14.7998 21.5288 14.3632 21.7301 13.8609 21.8375C13.3573 21.9463 12.8111 22 12.2246 22H7V10H12.6022C14.013 10.0216 15.0145 10.4451 15.6054 11.2778C15.9606 11.7885 16.1357 12.3991 16.1357 13.1088C16.1357 13.8447 15.9577 14.4307 15.5989 14.8757C15.4007 15.127 15.106 15.3536 14.7162 15.5586C15.3063 15.7838 15.7538 16.1335 16.0528 16.6195C16.354 17.1011 16.5046 17.6894 16.5046 18.376C16.5053 19.0887 16.3367 19.7276 15.9909 20.2913ZM12.1655 16.7157C12.662 16.7217 13.0489 16.7873 13.3241 16.9185C13.817 17.1518 14.0627 17.582 14.0627 18.206C14.0627 18.9448 13.8076 19.4436 13.3011 19.7045C13.0194 19.8469 12.6296 19.9155 12.1259 19.9155H9.67607V16.7157H12.1655ZM13.8249 13.3772C13.8249 13.8834 13.6693 14.2346 13.3559 14.4322C13.0417 14.6305 12.6332 14.7296 12.1295 14.7304H9.67607V12.083H11.8341C12.3882 12.083 12.8457 12.1471 13.2031 12.2701C13.6188 12.4483 13.8249 12.8188 13.8249 13.3772Z" className={iconCls} />
        <path d="M18.5235 10.4965H23.1933V11.6968H18.5235V10.4965Z" className={iconCls} />
        <path fillRule="evenodd" clipRule="evenodd" d="M24.9976 17.96H18.9479C18.9818 18.8241 19.2693 19.4279 19.8169 19.7746C20.1462 19.9916 20.5461 20.0967 21.0137 20.0967C21.5087 20.0967 21.9079 19.9677 22.2192 19.7038C22.3878 19.5636 22.5355 19.3646 22.6645 19.1141H24.8816C24.8239 19.6248 24.5573 20.1407 24.0767 20.6677C23.3346 21.5035 22.2919 21.9232 20.9532 21.9232C19.8464 21.9232 18.8723 21.5676 18.0264 20.8646C17.1833 20.1593 16.7582 19.0119 16.7582 17.4217C16.7582 15.9314 17.1387 14.7893 17.9017 13.9945C18.6676 13.1998 19.6562 12.8032 20.8739 12.8032C21.5966 12.8032 22.2466 12.9366 22.828 13.2035C23.4066 13.4734 23.8851 13.8969 24.2605 14.4769C24.6027 14.9891 24.8203 15.5803 24.9241 16.2565C24.9832 16.6464 25.0084 17.216 24.9976 17.96ZM19.5798 15.1456C19.8868 14.8198 20.3191 14.6528 20.8775 14.6528C21.3898 14.6528 21.8186 14.8086 22.1623 15.1195C22.5095 15.4274 22.7019 15.8807 22.7444 16.4764H19.0013C19.0805 15.9158 19.2722 15.4729 19.5798 15.1456Z" className={iconCls} />
      </g>
      <defs>
        <clipPath id="clip-behance"><rect width="32" height="32" fill="white" /></clipPath>
      </defs>
    </svg>
  )
}

function IconTelegram() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g clipPath="url(#clip-telegram)">
        <rect width="32" height="32" rx="16" className={bgCls} />
        <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="none" stroke="#25253B" strokeOpacity="0.1" />
        <path fillRule="evenodd" clipRule="evenodd" d="M24.9894 9.52626L21.9347 22.6522C21.8627 22.9621 21.4559 23.1026 21.1689 22.9162L16.9989 20.2117C16.7458 20.0475 16.4006 20.0562 16.1582 20.2328L13.8462 21.9163C13.578 22.1123 13.1736 22.0031 13.0709 21.7079L11.4655 17.0958L7.31794 15.713C6.89663 15.572 6.89303 15.0406 7.31314 14.8961L24.3349 9.03004C24.6957 8.90538 25.068 9.18777 24.9894 9.52626ZM12.8123 16.3597L20.9182 11.8999C21.0638 11.82 21.2137 11.996 21.0884 12.0996L14.3988 17.6546C14.1636 17.85 14.012 18.1119 13.969 18.3959L13.7412 19.9045C13.7109 20.1059 13.3943 20.1258 13.332 19.9309L12.4556 17.1799C12.3553 16.8661 12.5016 16.5309 12.8123 16.3597Z" className={iconCls} />
      </g>
      <defs>
        <clipPath id="clip-telegram"><rect width="32" height="32" fill="white" /></clipPath>
      </defs>
    </svg>
  )
}

function IconHhRu() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g clipPath="url(#clip-hhru)">
        <rect width="32" height="32" rx="16" className={bgCls} />
        <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="none" stroke="#25253B" strokeOpacity="0.1" />
        <path d="M24.1884 13.8833C23.6535 13.3288 22.8931 13.0258 21.9648 13.0258C20.811 13.0258 19.9251 13.4967 19.4149 14.3791V10H16.7396V22H19.415V17.7808C19.415 16.798 19.6156 16.1679 19.9171 15.7983C20.2089 15.4286 20.6191 15.2855 21.0621 15.2855C21.4555 15.2855 21.7641 15.4117 21.9816 15.6383C22.1991 15.8738 22.3246 16.2355 22.3246 16.7393V21.9911H25V16.2097C25 15.2269 24.7153 14.428 24.1893 13.8815L24.1884 13.8833ZM12.2252 13.0258C11.0714 13.0258 10.1846 13.4967 9.67538 14.3791V10H7V22H9.67538V17.7808C9.67538 16.798 9.87519 16.1679 10.1767 15.7983C10.4684 15.4286 10.8787 15.2855 11.3225 15.2855C11.7151 15.2855 12.0245 15.4117 12.242 15.6383C12.4586 15.8738 12.5842 16.2355 12.5842 16.7393V21.9911H15.2595V16.2097C15.2595 15.2269 14.9757 14.428 14.4408 13.8735C13.9139 13.319 13.1527 13.0258 12.2252 13.0258Z" className={iconCls} />
      </g>
      <defs>
        <clipPath id="clip-hhru"><rect width="32" height="32" fill="white" /></clipPath>
      </defs>
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'Behance',  Icon: IconBehance,  href: 'https://www.behance.net/mas040500416c' },
  { label: 'Telegram', Icon: IconTelegram, href: 'https://t.me/nastasia_miasnikova' },
  { label: 'hh.ru',    Icon: IconHhRu,     href: 'https://hh.ru/resume/8abdeb2cff0e6fd6d80039ed1f3752694f6365' },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function Contacts() {
  return (
    <section
      id="contacts"
      className="
        bg-bg-base w-full
        flex flex-col lg:flex-row gap-sp-40 items-start
        px-section-x py-section-y section-px
      "
    >
      <motion.div
        className="flex flex-col gap-sp-32 items-start w-full max-w-[620px] lg:w-[620px] lg:flex-none overflow-clip"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="text-accent text-mobile-section-label uppercase md:text-tablet-section-label lg:text-section-label">
          КОНТАКТЫ
        </p>
        <h2 className="text-text-primary text-mobile-h1 md:text-tablet-h1 lg:text-h1">
          Давайте работать вместе
        </h2>
        <p className="text-text-primary text-mobile-body md:text-tablet-body lg:text-body">
          Открыта к новым проектам и коллаборациям.<br />Отвечаю в течение 24 часов.
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col gap-[16px] items-start overflow-clip"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <div className="flex flex-col gap-[8px] items-start">
          <span className="text-text-secondary text-[14px] leading-[18px] font-normal">
            Почта
          </span>
          <a
            href="mailto:mas040500@gmail.com"
            className="text-text-primary text-[16px] leading-[20px] font-medium hover:text-accent transition-colors duration-200"
          >
            mas040500@gmail.com
          </a>
        </div>

        {SOCIAL_LINKS.map(({ label, Icon, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-row gap-[12px] items-center"
          >
            <Icon />
            <span className="text-[16px] leading-[20px] font-medium text-text-primary transition-colors duration-200 group-hover:text-accent">{label}</span>
          </a>
        ))}
      </motion.div>
    </section>
  )
}
