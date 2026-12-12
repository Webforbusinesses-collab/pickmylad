import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BRANCH_LOCATIONS, type BranchLocation } from '../data/laundryData';

function BranchCard({ branch, idx }: { branch: BranchLocation; idx: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Subtle animated glowing border around branch card */}
      <div className="animated-border-track flex h-full flex-col rounded-3xl border border-sky-100 p-[2px] shadow-[0_12px_34px_-18px_rgba(8,36,91,0.22)]">
        <div
          aria-hidden="true"
          className="animated-border-beam animated-border-beam-hover"
        />

        <div className="relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-white">
          <div>
            {/* Branch Visual */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#F4F9FF] to-[#E2F0FC]">
              {!imgError ? (
                <img
                  src={branch.image}
                  alt={branch.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <MapPin className="h-8 w-8 text-[#0077CC]" aria-hidden="true" />
                  <span className="font-display text-sm font-bold text-[#08245B]">
                    {branch.label}
                  </span>
                </div>
              )}
            </div>

            {/* Branch Metadata & Address */}
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0077CC]">
                <span className="tabular-nums">Branch {branch.index}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{branch.label}</span>
              </div>

              <h3 className="font-display mt-2 text-xl font-bold text-[#08245B]">
                {branch.name}
              </h3>

              <div className="mt-3.5 flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#0077CC]"
                  aria-hidden="true"
                />
                <address className="not-italic">
                  {branch.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              {branch.addressNote && (
                <p className="mt-2.5 text-xs text-slate-500">{branch.addressNote}</p>
              )}
            </div>
          </div>

          {/* Get Directions Action */}
          <div className="border-t border-sky-100 bg-[#FAFCFF] px-6 py-4">
            <a
              href={branch.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#08245B] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#0077CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function BranchesSection() {
  return (
    <section
      id="branches"
      className="border-t border-sky-100 bg-gradient-to-b from-white to-[#F4F9FF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-sky-100 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0077CC]">Hyderabad Locations</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#08245B] [text-wrap:balance] sm:text-4xl">
              Our Branches – Find Us Near You
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Visit your nearest Pick My Laundry branch for convenient and professional laundry
              services.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {BRANCH_LOCATIONS.map((branch, idx) => (
            <BranchCard key={branch.id} branch={branch} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
