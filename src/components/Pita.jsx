const ITEMS = Array.from({ length: 10 })

function PitaTrack({ textClass, dotClass }) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4 md:gap-7 md:pr-7">
      {ITEMS.map((_, idx) => (
        <div key={idx} className="flex shrink-0 items-center gap-4 md:gap-7">
          <span
            className={`font-serif text-[20px] leading-none tracking-[-0.02em] md:text-[36px] lg:text-[46px] ${textClass}`}
          >
            plĕsir
          </span>
          <span
            className={`inline-block h-[5px] w-[5px] rounded-full md:h-[9px] md:w-[9px] lg:h-[11px] lg:w-[11px] ${dotClass}`}
          />
        </div>
      ))}
    </div>
  )
}

export default function Pita({ variant = 'top', className = '' }) {
  const isTop = variant === 'top'
  const bgClass = isTop ? 'bg-yellow' : 'bg-orange'
  const textClass = isTop ? 'text-blue' : 'text-pink'
  const dotClass = isTop ? 'bg-blue' : 'bg-pink'

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden py-1.5 select-none md:py-2.5 lg:py-3.5 ${bgClass} ${className}`}
    >
      <div className="animate-pita-marquee flex w-max">
        <PitaTrack textClass={textClass} dotClass={dotClass} />
        <PitaTrack textClass={textClass} dotClass={dotClass} />
      </div>
    </div>
  )
}
