import type { ReactNode } from 'react'

export type IconName =
  | 'document'
  | 'cart'
  | 'home'
  | 'people'
  | 'tag'
  | 'chat'
  | 'box'
  | 'clock'
  | 'check'
  | 'receipt'
  | 'phone'
  | 'megaphone'
  | 'book'
  | 'close'
  | 'arrow'

const paths: Record<IconName, ReactNode> = {
  document: (
    <>
      <path d="M14 3H6v18h12V7z" />
      <path d="M14 3v4h4M9 13h6M9 17h6" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2 11h11l2-8H6" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="17" cy="20" r="1.5" />
    </>
  ),
  home: (
    <>
      <path d="M3 21V9l9-6 9 6v12" />
      <path d="M7 21v-8h10v8" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 4a3 3 0 010 6M21 20c0-2-1-4-3-5" />
    </>
  ),
  tag: (
    <>
      <path d="M3 12V3h9l9 9-9 9z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  box: (
    <>
      <path d="M3 7l9-4 9 4-9 4z" />
      <path d="M3 7v10l9 4 9-4V7M12 11v10" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="M5 12l5 5 9-10" />,
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 10v4h4l8 5V5l-8 5z" />
      <path d="M19 9a4 4 0 010 6" />
    </>
  ),
  book: (
    <>
      <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 01-3-3z" />
      <path d="M4 17a3 3 0 013-3h11M8 8h6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
}

type IconProps = {
  name: IconName
  size?: number
  stroke?: string
}

export function Icon({ name, size = 20, stroke = '#B4470C' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: '0 0 auto' }}
    >
      {paths[name]}
    </svg>
  )
}
