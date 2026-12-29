import { Activity, LayoutGrid, MapPin, Ticket } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, HowItWorksStep } from '../data/queuelessData';

function StepIcon({ name }: { name: HowItWorksStep['iconName'] }) {
  const cls = 'w-5 h-5 text-[#146A62]';
  switch (name) {
    case 'layout-grid':
      return <LayoutGrid className={cls} strokeWidth={1.9} />;
    case 'map-pin':
      return <MapPin className={cls} strokeWidth={1.9} />;
    case 'ticket':
      return <Ticket className={cls} strokeWidth={1.9} />;
    case 'activity':
      return <Activity className={cls} strokeWidth={1.9} />;
  }
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#F7F9F1] py-20 sm:py-24 border-b border-[#C9D3CE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#146A62] mb-3">How It Works</p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#146A62] text-balance">
              Four simple steps from booking to your turn.
            </h2>
          </div>
          <p className="text-sm text-[#526460] max-w-xs md:text-right leading-relaxed">
            No payment details required. All online token bookings are free initially.
          </p>
        </div>

        <div className="mt-14 relative">
          {/* Subtle connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-[#C9D3CE]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative z-10 w-12 h-12 rounded-xl bg-[#E6F0EC] border border-[#C4D7D1] flex items-center justify-center shrink-0">
                    <StepIcon name={step.iconName} />
                  </div>
                  <span className="font-[var(--font-mono)] text-xs font-semibold text-[#526460] tabular-nums">
                    Step {step.number}
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] text-lg font-bold tracking-[-0.015em] text-[#146A62]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2D3D3A]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
