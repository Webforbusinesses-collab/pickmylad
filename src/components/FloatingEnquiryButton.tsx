interface FloatingEnquiryButtonProps {
  onClick: () => void;
}

export function WhatsAppLogoIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M16.02 7.2c-4.82 0-8.74 3.9-8.74 8.7 0 1.54.41 3.04 1.18 4.36L7.2 24.8l4.66-1.22a8.76 8.76 0 0 0 4.16 1.05h.01c4.82 0 8.74-3.9 8.74-8.7a8.7 8.7 0 0 0-8.75-8.73Zm5.1 12.36c-.22.61-1.27 1.17-1.75 1.24-.45.07-1.02.1-1.64-.1-.38-.12-.86-.28-1.48-.55-2.6-1.12-4.3-3.74-4.43-3.91-.13-.17-1.06-1.41-1.06-2.69 0-1.28.67-1.91.91-2.17.24-.26.52-.33.69-.33.17 0 .35 0 .5.01.16.01.38-.06.59.45.22.52.74 1.8.8 1.93.07.13.11.28.02.45-.09.17-.13.28-.26.43-.13.15-.27.34-.39.46-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.79.99.88 1.83 1.16 2.09 1.29.26.13.41.11.56-.07.15-.17.65-.76.82-1.02.17-.26.35-.22.59-.13.24.09 1.52.72 1.78.85.26.13.43.19.5.3.06.11.06.64-.16 1.25Z"
      />
    </svg>
  );
}

export function FloatingEnquiryButton({ onClick }: FloatingEnquiryButtonProps) {
  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      <div className="animated-border-track rounded-xl p-[2px] shadow-[0_10px_28px_-8px_rgba(2,132,199,0.5)]">
        <div aria-hidden="true" className="animated-border-beam animated-border-beam-fast" />
        <button
          type="button"
          onClick={onClick}
          className="relative z-10 inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[10px] bg-[#08245B] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#0077CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:text-sm"
        >
          <WhatsAppLogoIcon className="h-5 w-5 shrink-0" />
          <span>WhatsApp Enquiry</span>
        </button>
      </div>
    </div>
  );
}
