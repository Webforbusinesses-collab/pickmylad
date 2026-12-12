import { MapPin, Phone } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  BUSINESS_WHATSAPP_DISPLAY,
  STORE_MAPS_URL,
} from '../data/laundryData';
import { WhatsAppLogoIcon } from './FloatingEnquiryButton';

interface FooterProps {
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function Footer({ onOpenEnquiry }: FooterProps) {
  return (
    <footer className="border-t border-sky-100 bg-[#F4F9FF] pb-20 pt-12 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-sky-200/70 pb-8 md:flex-row md:items-center">
          <div>
            <img
              src={BRAND_LOGO_URL}
              alt="Pick My Laundry"
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-3 max-w-sm text-sm text-slate-600">
              Clean • Fresh • Care. Free doorstep pickup and delivery within 5 km.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#free-pickup" className="transition-colors hover:text-[#0077CC]">
              Free Pickup
            </a>
            <a href="#services" className="transition-colors hover:text-[#0077CC]">
              Services
            </a>
            <a href="#our-work" className="transition-colors hover:text-[#0077CC]">
              See Our Work
            </a>
            <a href="#branches" className="transition-colors hover:text-[#0077CC]">
              Our Branches
            </a>
            <a href="#why-choose-us" className="transition-colors hover:text-[#0077CC]">
              Why Choose Us
            </a>
          </div>

          <div className="flex flex-col items-start gap-2.5 text-sm md:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={STORE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#08245B] hover:text-[#0077CC]"
              >
                <MapPin className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                <span>Store Directions</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-700 tabular-nums">
                <Phone className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                <span>{BUSINESS_WHATSAPP_DISPLAY}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0077CC] underline-offset-4 hover:underline"
            >
              <WhatsAppLogoIcon className="h-4 w-4 shrink-0" />
              <span>Open WhatsApp Enquiry Form</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Pick My Laundry. All rights reserved.</p>
          <p>Commercial Laundry · Dry Cleaning · Steam Ironing</p>
        </div>
      </div>
    </footer>
  );
}
