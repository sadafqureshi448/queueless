import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { QueueLessLogo } from './QueueLessLogo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'About', id: 'about' },
  { label: 'Target Users', id: 'target-users' },
  { label: 'Contact', id: 'contact' },
] as const;

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F7F9F1] border-b border-[#C9D3CE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] sm:h-[82px] md:h-[88px] flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded QueueLess logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#146A62] rounded-md shrink-0"
          aria-label="QueueLess home"
        >
          <QueueLessLogo variant="dark" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="text-sm font-medium text-[#2D3D3A] hover:text-[#0C5953] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#146A62] hover:after:w-full after:transition-all after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#146A62] rounded-sm"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('demo')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FCFDF9] bg-[#146A62] hover:bg-[#0C5953] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146A62]"
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#146A62] hover:bg-[#EEF2EA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146A62]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F9F1] border-t border-[#C9D3CE] px-5 py-4">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="w-full text-left py-3 px-2 text-base font-medium text-[#146A62] hover:text-[#146A62] hover:bg-[#EEF2EA] rounded-lg transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-[#C9D3CE]">
              <button
                type="button"
                onClick={() => handleLinkClick('demo')}
                className="w-full py-3 px-4 text-sm font-semibold text-[#FCFDF9] bg-[#146A62] hover:bg-[#0C5953] rounded-lg transition-colors cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
