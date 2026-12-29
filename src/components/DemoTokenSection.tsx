import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, FastForward, MapPin, RotateCcw, Ticket, Users } from 'lucide-react';
import { DEMO_CATEGORIES, DemoCategory } from '../data/queuelessData';

interface DemoToken {
  tokenCode: string;
  visitorName: string;
  categoryLabel: string;
  locationName: string;
  area: string;
  position: number;
  avgMinutes: number;
  bookedAt: string;
}

const STORAGE_KEY = 'queueless_demo_token_v1';

function loadSavedToken(): DemoToken | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoToken;
    if (
      typeof parsed?.tokenCode === 'string' &&
      typeof parsed?.position === 'number' &&
      typeof parsed?.avgMinutes === 'number'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function DemoTokenSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<DemoCategory['id']>('hospital');
  const [selectedLocationId, setSelectedLocationId] = useState<string>(DEMO_CATEGORIES[0].locations[0].id);
  const [visitorName, setVisitorName] = useState('');
  const [formError, setFormError] = useState('');
  const [activeToken, setActiveToken] = useState<DemoToken | null>(() => loadSavedToken());

  const selectedCategory = useMemo(
    () => DEMO_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? DEMO_CATEGORIES[0],
    [selectedCategoryId]
  );

  const selectedLocation = useMemo(
    () => selectedCategory.locations.find((l) => l.id === selectedLocationId) ?? selectedCategory.locations[0],
    [selectedCategory, selectedLocationId]
  );

  useEffect(() => {
    try {
      if (activeToken) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(activeToken));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [activeToken]);

  const handleCategoryChange = (categoryId: DemoCategory['id']) => {
    setSelectedCategoryId(categoryId);
    const nextCategory = DEMO_CATEGORIES.find((c) => c.id === categoryId) ?? DEMO_CATEGORIES[0];
    setSelectedLocationId(nextCategory.locations[0].id);
    setFormError('');
  };

  const handleBookDemoToken = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = visitorName.trim();
    if (!trimmed) {
      setFormError('Please enter your name to generate a sample demo token.');
      return;
    }
    setFormError('');
    const sampleNumber = 100 + Math.floor(Math.random() * 40 + 1);
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActiveToken({
      tokenCode: `${selectedCategory.prefix}-${sampleNumber}`,
      visitorName: trimmed,
      categoryLabel: selectedCategory.label,
      locationName: selectedLocation.name,
      area: selectedLocation.area,
      position: selectedLocation.sampleAhead + 1,
      avgMinutes: selectedCategory.avgMinutesPerVisitor,
      bookedAt: nowLabel,
    });
  };

  const handleAdvanceSimulation = () => {
    setActiveToken((prev) => {
      if (!prev || prev.position <= 0) return prev;
      return { ...prev, position: prev.position - 1 };
    });
  };

  const handleResetDemo = () => {
    setActiveToken(null);
    setVisitorName('');
    setFormError('');
  };

  const estimatedMinutes = activeToken
    ? activeToken.position <= 1
      ? activeToken.position === 0
        ? 0
        : activeToken.avgMinutes
      : (activeToken.position - 1) * activeToken.avgMinutes
    : selectedLocation.sampleAhead * selectedCategory.avgMinutesPerVisitor;

  return (
    <section id="demo" className="bg-[#EEF2EA] py-20 sm:py-24 border-b border-[#C9D3CE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#146A62] mb-3">
            Interactive Concept Demo <span aria-hidden="true" className="mx-1.5 text-[#A8B7B1]">·</span> Sample Data Only
          </p>
          <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#146A62] text-balance">
            Preview how free token booking works.
          </h2>
          <p className="mt-4 text-base text-[#2D3D3A] leading-relaxed">
            Try the QueueLess booking and queue-tracking flow below using simulated sample data. Live hospital, bank, and office connections are not yet active.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Step-by-step free demo form */}
          <div className="lg:col-span-7 bg-[#FCFDF9] rounded-2xl border border-[#C9D3CE] p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-7 border-b border-[#DBE2DE]">
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#146A62]">
                Demo Token Request
              </h3>
              <span className="text-xs font-semibold text-[#146A62]">
                Fee: Free <span aria-hidden="true" className="mx-1.5 text-[#A8B7B1]">·</span> No payment required
              </span>
            </div>

            <form onSubmit={handleBookDemoToken} className="space-y-6" noValidate>
              {/* Step 1: Choose a Service */}
              <div>
                <label className="block text-sm font-semibold text-[#146A62] mb-3">
                  1. Choose a Service
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="group" aria-label="Service category">
                  {DEMO_CATEGORIES.map((category) => {
                    const isActive = category.id === selectedCategoryId;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => handleCategoryChange(category.id)}
                        className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-[#146A62] text-[#F7F9F1] border-[#146A62]'
                            : 'bg-[#F7F9F1] text-[#2D3D3A] border-[#C9D3CE] hover:border-[#146A62] hover:text-[#146A62]'
                        }`}
                      >
                        {category.label.split(' / ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Select Your Location */}
              <div>
                <label htmlFor="demo-location" className="block text-sm font-semibold text-[#146A62] mb-2">
                  2. Select Your Location
                </label>
                <select
                  id="demo-location"
                  value={selectedLocationId}
                  onChange={(e) => setSelectedLocationId(e.target.value)}
                  className="w-full px-4 py-3 text-sm text-[#146A62] bg-[#F7F9F1] border border-[#C9D3CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#146A62]/25 focus:border-[#146A62] transition-colors"
                >
                  {selectedCategory.locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} — {loc.area}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#526460]">
                  Simulated queue ahead: <span className="font-[var(--font-mono)] tabular-nums font-medium text-[#146A62]">{selectedLocation.sampleAhead}</span> sample visitors · Estimated wait <span className="font-[var(--font-mono)] tabular-nums font-medium text-[#146A62]">{selectedLocation.sampleAhead * selectedCategory.avgMinutesPerVisitor} min</span>
                </p>
              </div>

              {/* Step 3: Visitor Name */}
              <div>
                <label htmlFor="demo-visitor-name" className="block text-sm font-semibold text-[#146A62] mb-2">
                  3. Visitor Name (Demo Only)
                </label>
                <input
                  id="demo-visitor-name"
                  type="text"
                  value={visitorName}
                  onChange={(e) => {
                    setVisitorName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Enter a name for the sample token"
                  className="w-full px-4 py-3 text-sm text-[#146A62] placeholder:text-[#637570] bg-[#F7F9F1] border border-[#C9D3CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#146A62]/25 focus:border-[#146A62] transition-colors"
                />
                {formError && (
                  <p className="mt-2 text-xs font-medium text-red-700" role="alert">
                    {formError}
                  </p>
                )}
              </div>

              {/* Action row */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#146A62] hover:bg-[#0C5953] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146A62]"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Book Free Demo Token</span>
                </button>
                <span className="text-xs text-[#526460]">
                  Stored locally in your browser for this demo.
                </span>
              </div>
            </form>
          </div>

          {/* Right column: Live simulated token preview card */}
          <div className="lg:col-span-5 bg-[#0C5953] text-[#F7F9F1] rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
            {activeToken ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/15">
                    <span className="text-xs font-medium text-[#B2D3CD]">
                      Sample Demo Token
                    </span>
                    <span className="font-[var(--font-mono)] text-xs text-[#DCE9E5] tabular-nums">
                      Booked {activeToken.bookedAt}
                    </span>
                  </div>

                  <div className="mt-7 text-center py-6 px-4 rounded-xl bg-white/[0.06] border border-white/12">
                    <p className="text-xs text-[#DCE9E5] mb-2">Token Number</p>
                    <p className="font-[var(--font-mono)] text-5xl font-semibold tracking-tight text-white tabular-nums">
                      {activeToken.tokenCode}
                    </p>
                    <p className="mt-3 text-sm text-[#DCE9E5]">{activeToken.visitorName}</p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.05] border border-white/12">
                      <div className="flex items-center gap-2 text-xs text-[#DCE9E5] mb-1.5">
                        <Users className="w-3.5 h-3.5 text-[#B2D3CD]" />
                        <span>Queue Position</span>
                      </div>
                      <p className="font-[var(--font-mono)] text-xl font-semibold text-white tabular-nums">
                        {activeToken.position === 0 ? 'Now' : `#${activeToken.position}`}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.05] border border-white/12">
                      <div className="flex items-center gap-2 text-xs text-[#DCE9E5] mb-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#B2D3CD]" />
                        <span>Est. Wait (Sample)</span>
                      </div>
                      <p className="font-[var(--font-mono)] text-xl font-semibold text-white tabular-nums">
                        {estimatedMinutes === 0 ? '0 min' : `${estimatedMinutes} min`}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-2.5 text-xs text-[#DCE9E5] leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#B2D3CD] shrink-0 mt-0.5" />
                    <span>
                      {activeToken.locationName} · {activeToken.area} · Free Token
                    </span>
                  </div>

                  {activeToken.position === 0 && (
                    <div className="mt-5 p-3.5 rounded-lg bg-[#146A62] border border-[#B2D3CD]/50 flex items-center gap-2.5 text-xs font-medium text-[#E6F0EC]">
                      <CheckCircle2 className="w-4 h-4 text-[#B2D3CD] shrink-0" />
                      <span>Demo complete: Your sample token is now being served.</span>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAdvanceSimulation}
                    disabled={activeToken.position === 0}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#146A62] hover:bg-[#2A8F81] disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FastForward className="w-3.5 h-3.5" />
                    <span>Simulate Next Served</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col justify-between h-full">
                <div>
                  <p className="text-xs font-medium text-[#B2D3CD] pb-5 border-b border-white/15">
                    Step 4 · Track Your Queue
                  </p>
                  <div className="mt-10">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                      <Ticket className="w-6 h-6 text-[#B2D3CD]" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                      Your sample token preview will appear here.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#DCE9E5]">
                      Select a service category, choose a sample location, and enter a name to generate a simulated queue token. You can then step the queue forward to see how tracking works.
                    </p>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/15 text-xs text-[#C4D7D2] leading-relaxed">
                  Queue Status Notifications and live Appointment Scheduling are marked Coming Soon and are not simulated here.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
