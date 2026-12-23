export function Web({ className = "", opacity = 0.15 }) {
  return (
    <svg
      className={className}
      width="160"
      height="160"
      viewBox="0 0 160 160"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M80 16 Q80 160 80 160"
        stroke="#0a0a0a"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 80 Q144 80 144 80"
        stroke="#0a0a0a"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M80 16 Q32 80 128 144"
        stroke="#0a0a0a"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M80 16 Q128 80 32 144"
        stroke="#0a0a0a"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M24 48 Q80 112 136 48"
        stroke="#0a0a0a"
        strokeWidth="0.5"
        strokeLinecap="round"
      />
      <path
        d="M136 48 Q80 112 24 48"
        stroke="#0a0a0a"
        strokeWidth="0.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
