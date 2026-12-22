import { registration, traceMark } from "@/lib/brand";

export function ImageMonogram({ size, ink, accent }: { size: number; ink: string; accent: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d={registration} stroke={accent} strokeWidth="2" />
      <path d={traceMark} stroke={ink} strokeWidth="6.8" strokeLinejoin="miter" strokeLinecap="round" strokeMiterlimit="12" />
      <circle cx="55.6" cy="24.6" r="3.4" fill={accent} />
    </svg>
  );
}
