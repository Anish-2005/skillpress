import { registration, traceMark } from "@/lib/brand"

export function PressMark() {
  return <svg className="press-mark" aria-hidden="true" width="32" height="32" viewBox="0 0 64 64" fill="none">
    <path d={registration} stroke="var(--accent)" strokeWidth="2" />
    <path d={traceMark} stroke="currentColor" strokeWidth="6.8" strokeLinejoin="miter" strokeLinecap="round" strokeMiterlimit="12" />
    <circle cx="55.6" cy="24.6" r="3.4" fill="var(--accent)" />
  </svg>
}
