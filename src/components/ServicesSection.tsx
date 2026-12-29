import { ArrowRight, Bell, Calendar, Clock, ListOrdered, Ticket } from 'lucide-react';
import { QueueLessService, SERVICES } from '../data/queuelessData';

interface ServicesSectionProps {
  onOpenDemo: () => void;
}

function ServiceIcon({ name }: { name: QueueLessService['iconName'] }) {
  const cls = 'w-5 h-5 text-[#146A62]';
  switch (name) {
    case 'ticket':
      return <Ticket className={cls} strokeWidth={1.9} />;
    case 'calendar':
      return <Calendar className={cls} strokeWidth={1.9} />;
    case 'list-ordered':
      return <ListOrdered className={cls} strokeWidth={1.9} />;
    case 'clock':
      return <Clock className={cls} strokeWidth={1.9} />;
    case 'bell':
      return <Bell className={cls} strokeWidth={1.9} />;
  }
}

export function ServicesSection({ onOpenDemo }: ServicesSectionProps) {
  const [primaryService, ...secondaryServices] = SERVICES;

  return (
    <section id="services" className="bg-[#EEF2EA] py-20 sm:py-24 border-b border-[#C9D3CE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#146A62] mb-3">QueueLess Services</p>
          <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#146A62] text-balance">
            Five core tools designed to simplify everyday waiting.
          </h2>
          <p className="mt-4 text-base text-[#2D3D3A] leading-relaxed">
            Features shown in the interactive preview use sample data to illustrate the QueueLess concept. Capabilities not yet live are clearly marked as Coming Soon.
          </p>
        </div>

        {/* Asymmetric bento layout: featured lead service + 2x2 grid for remaining 4 */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Lead Service: 01. Free Online Token Booking */}
          <article className="lg:col-span-5 bg-[#0C5953] text-[#F7F9F1] rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-[var(--font-mono)] text-sm text-[#B2D3CD] tabular-nums">
                  {primaryService.number}
                </span>
                <span className="text-xs font-medium text-[#DCE9E5]">
                  {primaryService.statusLabel} <span aria-hidden="true" className="mx-1 text-[#6E9C94]">·</span> Free Initially
                </span>
              </div>

              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <Ticket className="w-5 h-5 text-[#B2D3CD]" strokeWidth={1.9} />
              </div>

              <h3 className="font-[var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-white">
                {primaryService.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#DCE9E5]">
                {primaryService.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col gap-4">
              <p className="text-xs text-[#C4D7D2] leading-relaxed">
                {primaryService.availabilityNote}
              </p>
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B2D3CD] hover:text-white transition-colors duration-150 w-fit cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Try the free demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Remaining 4 Services in clean 2x2 grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {secondaryServices.map((service) => (
              <article
                key={service.id}
                className="bg-[#FCFDF9] rounded-2xl p-7 border border-[#C9D3CE] flex flex-col justify-between transition-colors duration-150 hover:border-[#146A62]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-[var(--font-mono)] text-sm text-[#5A6D68] tabular-nums">
                      {service.number}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        service.status === 'coming-soon' ? 'text-[#526460]' : 'text-[#146A62]'
                      }`}
                    >
                      {service.statusLabel}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[#E6F0EC] flex items-center justify-center mb-5">
                    <ServiceIcon name={service.iconName} />
                  </div>

                  <h3 className="font-[var(--font-display)] text-lg font-bold tracking-[-0.015em] text-[#146A62]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#2D3D3A]">
                    {service.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-[#DBE2DE] text-xs text-[#526460]">
                  {service.availabilityNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
