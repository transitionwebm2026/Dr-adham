import type { SVGProps } from "react";
import {
  Activity,
  Bandage,
  ClipboardList,
  Ear,
  Handshake,
  HeartPulse,
  Layers,
  MessageCircle,
  Microscope,
  Orbit,
  Scale,
  Scan,
  ScanFace,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Target,
  type LucideIcon,
} from "lucide-react";

type P = SVGProps<SVGSVGElement> & { size?: number; strokeWidth?: number };

const base = (size = 24, strokeWidth = 1.75) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function ToothIcon({ size, strokeWidth, ...p }: P) {
  return (
    <svg {...base(size, strokeWidth)} {...p}>
      <path d="M7.2 3.2C5 3.2 3.6 5 3.6 7.3c0 1.9.8 3.2 1.3 4.9.5 1.8.6 4.2 1.2 6.6.4 1.6 2 1.7 2.4.1l.9-3.9c.3-1.1 1.9-1.1 2.2 0l.9 3.9c.4 1.6 2 1.5 2.4-.1.6-2.4.7-4.8 1.2-6.6.5-1.7 1.3-3 1.3-4.9 0-2.3-1.4-4.1-3.6-4.1-1.6 0-2.5.9-4.8.9S8.8 3.2 7.2 3.2Z" />
    </svg>
  );
}

export function ImplantIcon({ size, strokeWidth, ...p }: P) {
  return (
    <svg {...base(size, strokeWidth)} {...p}>
      <path d="M7 3.5c0-.6.5-1 1-1h8c.6 0 1 .4 1 1 0 2-1.3 3.5-3 3.5h-4C8.3 7 7 5.5 7 3.5Z" />
      <path d="M9.5 9h5M9 11.5h6M9.5 14h5M10 16.5h4M10.8 19h2.4" />
      <path d="M12 21.5v-.5" />
    </svg>
  );
}

export function ScalpelIcon({ size, strokeWidth, ...p }: P) {
  return (
    <svg {...base(size, strokeWidth)} {...p}>
      <path d="m14.5 9.5 6-6" />
      <path d="M14.5 9.5 4 20c-.6.6-.3 1.5.5 1.4 4.3-.6 8.2-3.2 10.6-6.8l1-1.6-2.6-3.5Z" />
      <path d="m16.5 7.5 1.5 1.5" />
    </svg>
  );
}

const lucideMap = {
  activity: Activity,
  bandage: Bandage,
  clipboard: ClipboardList,
  ear: Ear,
  handshake: Handshake,
  heart: HeartPulse,
  layers: Layers,
  message: MessageCircle,
  microscope: Microscope,
  orbit: Orbit,
  scale: Scale,
  scan: Scan,
  scanFace: ScanFace,
  shield: ShieldCheck,
  smile: Smile,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  target: Target,
} satisfies Record<string, LucideIcon>;

const customMap = { tooth: ToothIcon, implant: ImplantIcon, scalpel: ScalpelIcon };

export type IconName = keyof typeof lucideMap | keyof typeof customMap;

export function Icon({ name, size = 24, strokeWidth = 1.75, className }: { name: IconName; size?: number; strokeWidth?: number; className?: string }) {
  if (name in customMap) {
    const C = customMap[name as keyof typeof customMap];
    return <C size={size} strokeWidth={strokeWidth} className={className} />;
  }
  const L = lucideMap[name as keyof typeof lucideMap];
  return <L size={size} strokeWidth={strokeWidth} className={className} aria-hidden />;
}
