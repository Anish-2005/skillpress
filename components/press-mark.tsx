import { traceMark } from "@/lib/brand"

export function PressMark() {
  return <svg className="press-mark" aria-hidden="true" width="32" height="32" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="31" fill="var(--signet-stock, #dff482)" />
    <path d={traceMark} transform="translate(8 7) scale(.76)" stroke="#123330" strokeWidth="7.2" strokeLinejoin="miter" strokeLinecap="round" strokeMiterlimit="12" />
    <circle cx="50.25" cy="25.7" r="2.6" fill="#227566" />
  </svg>
}
