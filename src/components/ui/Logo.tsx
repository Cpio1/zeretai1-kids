/** Логотип: звёздочка на облачке + название. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 48 48" className={className}>
      <circle cx="24" cy="24" r="22" fill="#DCEEFF" />
      <path d="M12 36c-4 0-7-2.6-7-6s3-6 7-6c1-4.6 5-8 10-8 4.4 0 8 2.6 9.4 6.4.8-.2 1.6-.4 2.6-.4 4.6 0 8 3.4 8 7.4S39.6 36 35 36z" fill="#fff" />
      <path
        d="M24 6.5c.6 0 1.1.3 1.3.8l2.6 5.3 5.8.8c1.1.2 1.6 1.5.8 2.3l-4.2 4.1 1 5.8c.2 1.1-1 2-2 1.4L24 24.3l-5.2 2.7c-1 .6-2.2-.3-2-1.4l1-5.8-4.2-4.1c-.8-.8-.3-2.1.8-2.3l5.8-.8 2.6-5.3c.2-.5.7-.8 1.2-.8z"
        fill="#FFD76A"
        stroke="#f0b93a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="21.6" cy="16.6" r="1" fill="#293B60" />
      <circle cx="26.4" cy="16.6" r="1" fill="#293B60" />
      <path d="M22.4 19.2c1 .9 2.2.9 3.2 0" stroke="#293B60" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  );
}
