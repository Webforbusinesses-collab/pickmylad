import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { LAUNDRY_SERVICES, type LaundryService } from '../data/laundryData';

interface ServicesSectionProps {
  onOpenEnquiry: (preselectedService?: string) => void;
}

function ServiceCardVisual({ service }: { service: LaundryService }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F4F9FF] to-[#E5F1FC]">
      {service.image && !imgError ? (
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
          <Sparkles className="h-7 w-7 text-[#0077CC]" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-[#08245B]">
            {service.name}
          </span>
        </div>
      )}
    </div>
  );
}

export function ServicesSection({ onOpenEnquiry }: ServicesSectionProps) {
  return (
    <section id="services" className="border-t border-sky-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-sky-100 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0077CC]">Our Services</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#08245B] [text-wrap:balance] sm:text-4xl">
              Specialized care for everyday wear and fine fabrics.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Select any service below to open the pickup enquiry form with that service already
            selected.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LAUNDRY_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-sky-100 bg-[#FAFCFF] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-[0_12px_30px_-16px_rgba(0,119,204,0.22)]"
            >
              <div>
                <ServiceCardVisual service={service} />

                <div className="mt-4 flex items-baseline justify-between gap-2 text-xs font-semibold text-slate-500">
                  <span className="font-display text-sm font-bold text-[#0077CC] tabular-nums">
                    {service.index}
                  </span>
                  <span className="tabular-nums">{service.turnaround}</span>
                </div>

                <h3 className="font-display mt-2 text-lg font-bold text-[#08245B]">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-sky-100 pt-4">
                <p className="text-xs text-slate-500">{service.careNote}</p>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(service.name)}
                  className="mt-4 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#08245B] transition-colors duration-150 hover:border-[#0077CC] hover:bg-[#0077CC] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span>Book Service</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
