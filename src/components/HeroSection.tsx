import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/queuelessData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onGetStarted: () => void;
  onExploreServices: () => void;
}

export function HeroSection({ onGetStarted, onExploreServices }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#F7F9F1] border-b border-[#C9D3CE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.02em] text-[#146A62] mb-5">
              Book <span aria-hidden="true" className="mx-1.5 text-[#A8B7B1]">•</span> Track{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#A8B7B1]">•</span> Skip the Queue
            </p>

            <h1 className="font-[var(--font-display)] text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#146A62] text-balance">
              Your Time Matters. Skip the Waiting.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-[#2D3D3A] max-w-xl">
              Book your token online, track your queue, and save valuable time with QueueLess.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#146A62] hover:bg-[#0C5953] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C5953]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#146A62] bg-[#E4ECE6] hover:bg-[#D5E0D9] border border-[#C9D3CE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146A62]"
              >
                Explore Our Services
              </button>
            </div>

            <p className="mt-8 text-xs sm:text-sm text-[#526460] leading-relaxed max-w-lg">
              Startup concept being prepared for presentation to the National Incubation Center (NIC). All online token bookings are free initially.
            </p>
          </div>

          {/* Right visual column — stretched to match left column height */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl bg-[#EEF2EA] border border-[#C9D3CE] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
              <SmartImage
                src={GENERATED_IMAGES.hero}
                alt="Bright modern public service lobby where visitors relax comfortably while checking their smartphones instead of standing in crowded lines"
                fallbackTitle="Modern Queue-Free Waiting Experience"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width factual summary strip directly below hero split */}
        <div className="mt-14 pt-8 border-t border-[#C9D3CE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-sm font-semibold text-[#146A62]">Free Initially</p>
            <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
              Online token bookings carry no fee during the initial launch.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#146A62]">No Payment Processing</p>
            <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
              Zero subscription charges or payment steps required to book.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#146A62]">NIC Presentation Concept</p>
            <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
              Prepared for presentation to the National Incubation Center.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#146A62]">Transparent Preview</p>
            <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
              Demo features are clearly labeled separately from coming-soon tools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
