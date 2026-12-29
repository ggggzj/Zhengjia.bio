export default function WindowIcon() {
  return (
    <svg
      viewBox="0 0 100 86"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M17 12H82V74H17ZM14 9H85V12H14ZM11 74H88V77H11ZM16 77V80H83V77"
        fill="var(--bar)"
      />
      <path d="M21 16H78V71H21Z" fill="var(--hover)" />
      <path
        d="M22 60 36 48 49 57 64 44 77 56M22 67 38 58 49 64 63 54 77 65"
        opacity=".65"
      />
      <circle cx="62" cy="30" r="6" stroke="none" fill="var(--accent)" />
      <path d="M48 16V71M51 16V71M51 41H78V44H51M26 31Q29 30 31 34 32 30 36 29M34 25Q37 25 38 27 39 24 42 24" />
      <g className="sash">
        <path d="M21 16H48V71H21Z" fill="var(--bar)" />
        <path d="M24 19H45V68H24ZM24 41H45V44H24ZM45 47H48V52H45" />
      </g>
      <path d="M7 80H18M78 80H93" opacity=".65" />
    </svg>
  );
}
