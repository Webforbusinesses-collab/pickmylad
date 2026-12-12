import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_WHATSAPP_DISPLAY,
  STORE_MAPS_URL,
  WHY_CHOOSE_FEATURES,
} from '../data/laundryData';

interface WhyChooseUsSectionProps {
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function WhyChooseUsSection({ onOpenEnquiry }: WhyChooseUsSectionProps) {
  return (
    <section id="why-choose-us" className="border-t border-sky-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative + Store Location Card */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0077CC]">Why Choose Us</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#08245B] [text-wrap:balance] sm:text-4xl">
              Reliable garment care backed by commercial equipment.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We combine dedicated individual wash cycles, careful manual stain checks, and free
              pickup and delivery within 5 km so your wardrobe stays fresh without disrupting your
              week.
            </p>

            <div className="mt-8 rounded-2xl border border-sky-100 bg-[#F4F9FF] p-6">
              <h3 className="font-display text-base font-bold text-[#08245B]">
                Visit or Contact Pick My Laundry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Drop off garments directly at our counter or request doorstep pickup through our
                WhatsApp Enquiry form.
              </p>

              <div className="mt-5 flex flex-col gap-3 text-sm">
                <a
                  href={STORE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-xl border border-sky-200 bg-white px-4 py-2.5 font-semibold text-[#08245B] transition-colors hover:border-[#0077CC] hover:text-[#0077CC]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                    <span>Open Store Location in Google Maps</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-2 font-medium text-slate-700 tabular-nums">
                    <Phone className="h-4 w-4 text-[#0077CC]" aria-hidden="true" />
                    <span>{BUSINESS_WHATSAPP_DISPLAY}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenEnquiry()}
                    className="min-h-[40px] cursor-pointer rounded-lg bg-[#08245B] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0077CC]"
                  >
                    Book Doorstep Pickup
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 2x2 Feature Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_FEATURES.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-sky-100 bg-white p-6 transition-colors duration-150 hover:border-sky-300"
              >
                <span className="font-display text-sm font-bold text-[#0077CC] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-[#08245B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
