import { ArrowRight, MapPin, Truck } from 'lucide-react';
import { STORE_MAPS_URL } from '../data/laundryData';

interface FreePickupBannerProps {
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function FreePickupBanner({ onOpenEnquiry }: FreePickupBannerProps) {
  return (
    <section id="free-pickup" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="relative">
        {/* Subtle electric-blue/cyan outer glow */}
        <div
          aria-hidden="true"
          className="pickup-aura-glow pointer-events-none absolute -inset-1.5 rounded-[28px] bg-gradient-to-r from-[#0077CC]/35 via-cyan-400/40 to-sky-500/35 blur-xl"
        />

        {/* Animated border wrapper with continuously moving gradient lights along all 4 sides */}
        <div className="animated-border-track relative rounded-3xl p-[3px] shadow-[0_16px_44px_-16px_rgba(2,132,199,0.45)]">
          <div aria-hidden="true" className="animated-border-beam" />

          {/* Crisp inner white-and-ice-blue panel */}
          <div className="relative z-10 rounded-[21px] bg-gradient-to-br from-white via-[#F4FAFF] to-[#EAF5FF] px-6 py-8 sm:px-10 sm:py-11 lg:px-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0077CC]">
                  <Truck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Doorstep Collection &amp; Return</span>
                </div>

                <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#08245B] [text-wrap:balance] sm:text-3xl lg:text-4xl">
                  FREE PICKUP &amp; DELIVERY WITHIN{' '}
                  <span className="five-km-shine inline-block font-extrabold tabular-nums">
                    5 KM
                  </span>
                </h2>

                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  No extra delivery charges for homes, hostels, and offices within a 5 km radius
                  of our store. Share your live location right inside the enquiry form for rapid
                  doorstep pickup.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                  <span>Zero pickup fee within 5 km</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={STORE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0077CC] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Check store location</span>
                  </a>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry()}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0077CC] px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors duration-150 hover:bg-[#08245B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span>Book Free Pickup Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
