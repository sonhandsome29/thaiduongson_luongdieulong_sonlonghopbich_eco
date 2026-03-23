export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="11" cy="11" r="6.8" />
      <path d="M16 16L20.2 20.2" strokeLinecap="round" />
    </svg>
  )
}

export function HeartIcon({ filled = false, ...props }) {
  return filled ? (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 20.4L4.8 13.3a4.6 4.6 0 010-6.5 4.5 4.5 0 016.4 0L12 7.6l0.8-0.8a4.5 4.5 0 016.4 0 4.6 4.6 0 010 6.5L12 20.4z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 20.4L4.8 13.3a4.6 4.6 0 010-6.5 4.5 4.5 0 016.4 0L12 7.6l0.8-0.8a4.5 4.5 0 016.4 0 4.6 4.6 0 010 6.5L12 20.4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CartIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M3.8 5.2H6l1.8 9.2h10l1.9-7.2H8.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17.4" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function AvatarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c1.4-3.4 4-5 7-5s5.6 1.6 7 5" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  )
}
