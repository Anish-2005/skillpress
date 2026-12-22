import { traceMark } from "@/lib/brand"

export function PressAtmosphere() {
  return (
    <svg className="press-atmosphere" viewBox="0 0 420 420" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="press-atmosphere-glow">
          <stop stopColor="var(--signal)" stopOpacity=".28" />
          <stop offset=".57" stopColor="var(--signal)" stopOpacity=".09" />
          <stop offset="1" stopColor="var(--signal)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="210" r="210" fill="url(#press-atmosphere-glow)" />
      <path
        d={traceMark}
        transform="translate(86 49) scale(4.6)"
        stroke="var(--accent)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
