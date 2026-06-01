/**
 * StatusBadge — соответствует Figma node 377:110 / 362:92
 * Белый фон, тень badge, иконка-точка accent, текст accent uppercase medium
 */
export default function StatusBadge({ text = 'Открыта к проектам' }: { text?: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-bg-base rounded-button px-[8px] py-[8px] shadow-badge shrink-0">
      {/* Зелёная / синяя точка */}
      <span className="w-[6px] h-[6px] rounded-full bg-accent shrink-0" aria-hidden="true" />
      <span className="text-accent text-[16px] leading-[18px] font-medium uppercase tracking-[0px] whitespace-nowrap">
        {text}
      </span>
    </div>
  )
}
