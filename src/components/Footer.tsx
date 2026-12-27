import { useState } from 'react';
import { Globe, Instagram, Linkedin, Mail, Share2 } from 'lucide-react';
import { QueueLessLogo } from './QueueLessLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Interactive Demo', id: 'demo' },
  { label: 'About Us', id: 'about' },
  { label: 'Target Users', id: 'target-users' },
  { label: 'Contact', id: 'contact' },
] as const;

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { id: 'instagram', label: 'Instagram', icon: Instagram },
  { id: 'website', label: 'Social Hub', icon: Globe },
  { id: 'share', label: 'Share Concept', icon: Share2 },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  const [notice, setNotice] = useState<string>('');

  const handleSocialClick = (label: string) => {
    setNotice(`${label} profile is coming soon upon official launch.`);
  };

  return (
    <footer className="bg-[#0B1E36] text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              aria-label="QueueLess home"
              className="inline-block"
            >
              <QueueLessLogo variant="light" />
            </a>
            <p className="mt-4 text-sm font-medium text-[#2DD4BF]">
              Book <span aria-hidden="true" className="mx-1.5 text-slate-500">•</span> Track{' '}
              <span aria-hidden="true" className="mx-1.5 text-slate-500">•</span> Skip the Queue
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              A smart digital queue management platform concept being prepared for presentation to the National Incubation Center (NIC). Not officially affiliated with or partnered with NIC.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-slate-300 hover:text-[#2DD4BF] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-4">Connect</h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
              <Mail className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-1" />
              <span>
                Customer inquiries and business partnership requests can be submitted via the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#2DD4BF] hover:underline cursor-pointer"
                >
                  contact form
                </button>
                .
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSocialClick(label)}
                  aria-label={`${label} (coming soon)`}
                  title={`${label} — coming soon`}
                  className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 hover:border-[#2DD4BF]/50 hover:text-[#2DD4BF] text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>

            {notice && (
              <p className="mt-3 text-xs text-[#CCFBF1]" role="status">
                {notice}
              </p>
            )}
          </div>
        </div>

        {/* Clean copyright bar — strictly no founding year and no fabricated status telemetry */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© QueueLess. All rights reserved.</p>
          <p>Free online token bookings initially · No payment processing</p>
        </div>
      </div>
    </footer>
  );
}
