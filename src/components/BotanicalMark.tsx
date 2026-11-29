interface BotanicalMarkProps {
  className?: string
}

export function BotanicalMark({ className = '' }: BotanicalMarkProps) {
  return (
    <svg aria-hidden="true" className={`botanical-mark ${className}`} viewBox="0 0 180 230" fill="none">
      <path d="M20 217C77 165 110 106 151 17" />
      <path d="M61 174C42 151 29 126 35 103C56 113 72 133 74 158" />
      <path d="M88 132C72 105 74 80 89 61C105 81 108 106 99 126" />
      <path d="M113 84C111 58 125 35 149 26C153 51 143 72 122 87" />
      <path d="M45 194C48 170 62 153 84 147C81 171 68 188 48 198" />
      <path d="M98 119C119 110 140 114 155 130C134 143 113 140 97 124" />
      <path d="M16 218C37 214 50 218 61 228" />
      <circle cx="150" cy="25" r="5" />
    </svg>
  )
}
