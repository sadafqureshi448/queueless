import { useState } from 'react';
import { Building2, CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';

type InquiryType = 'customer' | 'partnership' | 'presentation';

interface ContactFormState {
  fullName: string;
  email: string;
  organization: string;
  inquiryType: InquiryType;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  email: '',
  organization: '',
  inquiryType: 'customer',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    email: string;
    inquiryLabel: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const inquiryLabelMap: Record<InquiryType, string> = {
      customer: 'Customer Inquiry',
      partnership: 'Business Partnership',
      presentation: 'NIC Presentation Feedback',
    };

    setErrors({});
    setSubmittedRecord({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      inquiryLabel: inquiryLabelMap[form.inquiryType],
    });
    setForm(INITIAL_FORM);
  };

  const updateField = <K extends keyof ContactFormState>(key: K, value: ContactFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section id="contact" className="bg-[#F7F9F1] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#146A62] mb-3">Contact Us</p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#146A62] text-balance">
              Get in touch for inquiries or partnerships.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#2D3D3A]">
              Whether you have a question about the QueueLess concept, want to discuss a future pilot for your hospital, bank, or office, or are reviewing this presentation for NIC, we would value hearing from you.
            </p>

            <div className="mt-10 space-y-6 pt-8 border-t border-[#C9D3CE]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EC] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-[#146A62]" strokeWidth={1.85} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#146A62]">Customer Inquiries</h3>
                  <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
                    Questions about how free online token booking and queue tracking will work.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EC] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-[#146A62]" strokeWidth={1.85} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#146A62]">Business Partnerships</h3>
                  <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
                    Connect with us regarding potential collaborations for clinics, banks, and service desks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EC] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#146A62]" strokeWidth={1.85} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#146A62]">Direct Email</h3>
                  <p className="mt-1 text-sm text-[#2D3D3A] leading-relaxed">
                    Official email address will be published upon launch. Please use the inquiry form for now.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7 bg-[#EEF2EA] rounded-2xl border border-[#C9D3CE] p-7 sm:p-10">
            {submittedRecord ? (
              <div className="py-10 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-[#146A62]/15 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6 text-[#146A62]" />
                </div>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#146A62]">
                  Inquiry Preview Recorded
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#2D3D3A] max-w-md leading-relaxed">
                  Thank you, <span className="font-semibold text-[#146A62]">{submittedRecord.fullName}</span>. Your{' '}
                  <span className="font-medium text-[#146A62]">{submittedRecord.inquiryLabel}</span> ({submittedRecord.email}) has been validated in this presentation preview.
                </p>
                <p className="mt-3 text-xs text-[#526460] max-w-md leading-relaxed">
                  Note: Backend email delivery is coming soon, so this form does not send messages externally during the concept presentation stage.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="mt-8 px-5 py-2.5 text-sm font-semibold text-[#146A62] bg-[#FCFDF9] border border-[#C9D3CE] hover:border-[#146A62] rounded-lg transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label className="block text-sm font-semibold text-[#146A62] mb-2.5">
                    Inquiry Type
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="group" aria-label="Inquiry type">
                    {[
                      { id: 'customer' as const, label: 'Customer Inquiry' },
                      { id: 'partnership' as const, label: 'Business Partnership' },
                      { id: 'presentation' as const, label: 'NIC Feedback' },
                    ].map((option) => {
                      const active = form.inquiryType === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => updateField('inquiryType', option.id)}
                          className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#146A62] text-[#F7F9F1] border-[#146A62]'
                              : 'bg-[#FCFDF9] text-[#2D3D3A] border-[#C9D3CE] hover:border-[#146A62] hover:text-[#146A62]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#146A62] mb-2">
                      Full Name <span className="text-[#146A62]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm text-[#146A62] placeholder:text-[#637570] bg-[#FCFDF9] border border-[#C9D3CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#146A62]/25 focus:border-[#146A62] transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#146A62] mb-2">
                      Email Address <span className="text-[#146A62]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm text-[#146A62] placeholder:text-[#637570] bg-[#FCFDF9] border border-[#C9D3CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#146A62]/25 focus:border-[#146A62] transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-org" className="block text-sm font-semibold text-[#146A62] mb-2">
                    Organization <span className="text-[#637570] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => updateField('organization', e.target.value)}
                    placeholder="Hospital, bank, office, or company name"
                    className="w-full px-4 py-3 text-sm text-[#146A62] placeholder:text-[#637570] bg-[#FCFDF9] border border-[#C9D3CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#146A62]/25 focus:border-[#146A62] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#146A62] mb-2">
                    Message <span className="text-[#146A62]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell us about your inquiry or potential collaboration..."
                    className="w-full px-4 py-3 text-sm text-[#146A62] placeholder:text-[#637570] bg-[#FCFDF9] border border-[#C9D3CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#146A62]/25 focus:border-[#146A62] transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#146A62] hover:bg-[#0C5953] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146A62]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                  <p className="text-xs text-[#526460]">
                    Demo form preview · No external data transmission
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
