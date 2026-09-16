export function DevLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      role="img"
      aria-label="Sumesh developer logo"
      className={className}
    >
      <rect x="3" y="3" width="58" height="58" rx="14" fill="#18181B" stroke="#FFE873" strokeWidth="4" />
      <path
        d="M23 23 14 32l9 9"
        fill="none"
        stroke="#FFE873"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41 23l9 9-9 9"
        fill="none"
        stroke="#FFE873"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M35.5 18.5 28.5 45.5" fill="none" stroke="#FFE873" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
