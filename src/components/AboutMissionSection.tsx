import { GENERATED_IMAGES } from '../data/queuelessData';
import { SmartImage } from './SmartImage';

export function AboutMissionSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial visual column */}
          <div className="lg:col-span-5 flex">
            <div className="w-full overflow-hidden rounded-2xl bg-[#F3F6F8] border border-slate-200/80 min-h-[260px] sm:min-h-[340px]">
              <SmartImage
                src={GENERATED_IMAGES.workspace}
                alt="Clean minimalist workspace desk showing product flowchart sketches and planning notes for QueueLess"
                fallbackTitle="QueueLess Product Planning"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Exact About Us & Our Mission copy column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div>
              <p className="text-sm font-semibold text-[#0D9488] mb-3">About Us</p>
              <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0B1E36] text-balance">
                Making everyday services faster, easier, and more convenient.
              </h2>
              <p className="mt-5 text-base sm:text-[1.0625rem] leading-[1.7] text-slate-600 max-w-2xl">
                QueueLess is a smart digital queue management platform designed to reduce long waiting lines in hospitals, banks, clinics, and government offices. Our goal is to make everyday services faster, easier, and more convenient.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200">
              <p className="text-sm font-semibold text-[#0D9488] mb-2.5">Our Mission</p>
              <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-[#0B1E36] font-medium max-w-2xl">
                Our mission is to reduce waiting times and make services more accessible through smart technology. We believe everyone's time is valuable.
              </p>
            </div>

            {/* Honest startup presentation & pricing note — zero fake claims, zero founding year */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-[#0B1E36]">NIC Presentation Status</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  QueueLess is currently being prepared for presentation to the National Incubation Center (NIC). It is not officially affiliated with, selected by, or partnered with NIC.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0B1E36]">Initial Pricing Approach</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  All online token bookings are free initially. QueueLess does not charge subscriptions or process payments during this initial stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
