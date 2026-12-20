import { brand } from '../content';

// The wordmark from the old Lookbook design (Syne ExtraBold, uppercase) set in a blue block. In the dark theme the block gets a light outline.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#home" aria-label={`${brand.name}, home`} className={`inline-flex items-center justify-center bg-navy blue-grad text-[#DCDCDC] border-2 border-ink px-3 py-2.5 font-head font-extrabold uppercase leading-none tracking-tight whitespace-nowrap hover:text-white ${className}`}>
      <span className="-skew-x-6">{brand.name}</span>
    </a>
  );
}
