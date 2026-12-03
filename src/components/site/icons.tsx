import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

const line = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
}

const TOOTH_PATH =
  "M12 3.5C9.8 3.5 8.8 4.6 7 4.6C4 4.6 2 7.3 2 11C2 14 3 15.5 3.6 18.6C4.1 21 4.4 21.6 5.6 21.6C7 21.6 6.9 18.4 7.4 17C7.8 15.9 8.6 15.4 12 15.4C15.4 15.4 16.2 15.9 16.6 17C17.1 18.4 17 21.6 18.4 21.6C19.6 21.6 19.9 21 20.4 18.6C21 15.5 22 14 22 11C22 7.3 20 4.6 17 4.6C15.2 4.6 14.2 3.5 12 3.5Z"

export function ToothMark({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className} {...props}>
      <path d={TOOTH_PATH} />
      <path
        d="M8.2 8.4c.9-1.2 1.9-1.7 3-1.7"
        fill="none"
        stroke="#f5f3ef"
        strokeLinecap="round"
        strokeOpacity={0.45}
        strokeWidth={1.1}
      />
    </svg>
  )
}

export function ToothOutline({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <path d={TOOTH_PATH} />
    </svg>
  )
}

export function ImplantIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <path d="M7.2 8.6c0-.5.4-.9.9-.9h7.8c.5 0 .9.4.9.9l-.8 4.2c-.1.5-.5.8-1 .8H9c-.5 0-.9-.3-1-.8l-.8-4.2Z" />
      <path d="M9.2 13.6h5.6" />
      <path d="M9.7 13.6h4.6l-.6 6.3c-.1.9-.8 1.6-1.7 1.6s-1.6-.7-1.7-1.6l-.6-6.3Z" />
      <path d="M9.6 16h4.8M9.8 18h4.4M10 20h4" />
    </svg>
  )
}

export function CosmeticIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <g transform="translate(1.6 4.4) scale(0.7)">
        <path d={TOOTH_PATH} />
      </g>
      <path
        d="M19.2 3.6l.85 2.3 2.3.85-2.3.85-.85 2.3-.85-2.3-2.3-.85 2.3-.85Z"
        fill="currentColor"
        stroke="none"
      />
      <path
        d="M21.3 11.1l.5 1.35 1.35.5-1.35.5-.5 1.35-.5-1.35-1.35-.5 1.35-.5Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function BracesIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <path d="M3.5 9.2c0 6.3 3.8 10.6 8.5 10.6s8.5-4.3 8.5-10.6" />
      <rect x="3.6" y="12.6" width="3" height="3" rx="0.6" />
      <rect x="10.5" y="18.2" width="3" height="3" rx="0.6" />
      <rect x="17.4" y="12.6" width="3" height="3" rx="0.6" />
    </svg>
  )
}

export function ArrowLeft({ className, ...props }: IconProps) {
  return (
    <svg {...line} strokeWidth={1.6} className={className} {...props}>
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  )
}

export function ChevronDown({ className, ...props }: IconProps) {
  return (
    <svg {...line} strokeWidth={1.5} className={className} {...props}>
      <path d="M6 9.5l6 6 6-6" />
    </svg>
  )
}

export function MenuLines({ className, ...props }: IconProps) {
  return (
    <svg {...line} strokeWidth={1.4} className={className} {...props}>
      <path d="M4 9h16M4 15h16" />
    </svg>
  )
}

export function CloseIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} strokeWidth={1.4} className={className} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function PhoneIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <path d="M6.4 3.6c.7 0 1.3.4 1.6 1l.9 2c.3.7.1 1.5-.4 2l-.9.9a12.6 12.6 0 0 0 5.5 5.5l.9-.9c.5-.5 1.3-.7 2-.4l2 .9c.6.3 1 .9 1 1.6v2c0 1.1-.9 2-2 2A16.7 16.7 0 0 1 2.4 5.6c0-1.1.9-2 2-2h2Z" />
    </svg>
  )
}

export function MapPinIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <path d="M12 21c4.2-3.9 7-7.4 7-11a7 7 0 1 0-14 0c0 3.6 2.8 7.1 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function MailIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.6 6.6 8.4 6.3 8.4-6.3" />
    </svg>
  )
}

export function ClockIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2V12l3.2 2" />
    </svg>
  )
}

export function InstagramIcon({ className, ...props }: IconProps) {
  return (
    <svg {...line} className={className} {...props}>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.9h.01" />
    </svg>
  )
}
