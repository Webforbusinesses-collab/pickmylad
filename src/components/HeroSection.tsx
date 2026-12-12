import { useState } from 'react';
import { ArrowRight, MapPin, Phone, PlayCircle, Sparkles } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  BUSINESS_WHATSAPP_DISPLAY,
  STORE_MAPS_URL,
  WASHING_MACHINE_IMAGE_URL,
} from '../data/laundryData';

interface HeroSectionProps {
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const [machineImgError, setMachineImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-b from-[#F4F9FF] via-white to-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Brand Statement & Primary Conversion */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#0077CC]">
              Clean • Fresh • Care — Doorstep Laundry Studio
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#08245B] [text-wrap:balance] sm:text-5xl lg:text-[3.4rem]">
              Crisp, spotless garments picked up from your doorstep.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From stubborn mud stains on white trousers to daily wash-and-fold, steam ironing,
              and delicate saree rolling — Pick My Laundry cares for every fabric in commercial
              stacked machines with free pickup &amp; delivery within 5 km.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#08245B] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-all duration-150 hover:bg-[#0077CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <span>Schedule Free Pickup</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#our-work"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-3 text-sm font-semibold whitespace-nowrap text-[#08245B] transition-colors duration-150 hover:border-sky-400 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <PlayCircle className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                <span>See Our Work in Action</span>
              </a>
            </div>

            {/* Quiet unboxed metadata strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-sky-100 pt-6 text-sm text-slate-600">
              <a
                href={STORE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#08245B] transition-colors hover:text-[#0077CC]"
              >
                <MapPin className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                <span>Visit Store on Google Maps</span>
              </a>
              <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                <span>Call / Enquiry: {BUSINESS_WHATSAPP_DISPLAY}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Commercial Washing Machine Showcase & Official Brand Card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(8,36,91,0.2)] sm:p-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F4F9FF] to-[#E6F1FC]">
                {!machineImgError ? (
                  <img
                    src={WASHING_MACHINE_IMAGE_URL}
                    alt="Commercial front-load washing machine in Pick My Laundry studio"
                    referrerPolicy="no-referrer"
                    onError={() => setMachineImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <Sparkles className="h-10 w-10 text-[#0077CC]" aria-hidden="true" />
                    <p className="font-display text-base font-bold text-[#08245B]">
                      Commercial Garment Care Studio
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-sky-100 pt-5 sm:flex-row">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Pick My Laundry — Clean Fresh Care Official Logo"
                  referrerPolicy="no-referrer"
                  className="h-12 w-auto object-contain"
                />

                <div className="grid grid-cols-3 gap-4 text-center sm:text-right">
                  <div>
                    <p className="font-display text-lg font-bold text-[#08245B] tabular-nums">
                      5 KM
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">Free Pickup</p>
                  </div>
                  <div className="border-x border-sky-100 px-3">
                    <p className="font-display text-lg font-bold text-[#0077CC] tabular-nums">
                      8
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">Services</p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[#08245B] tabular-nums">
                      100%
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">Hygienic</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
