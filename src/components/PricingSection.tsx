import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, CheckCircle2, X } from 'lucide-react';

export type BillingCycle = 'monthly' | 'annual';

interface PricingSectionProps {
  onStartFree: () => void;
  compact?: boolean;
}

const CREATOR_FEATURES = [
  '30 media hours / month',
  '800 AI credits / month',
  '+1,000 bonus credits',
  'Export 4k, watermark-free',
  'Full access to AI tools that remove Filler Words, create new clips',
  'AI Speech with video regenerate of transcript editing',
];

export function PricingSection({ onStartFree, compact = false }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [selectedCreatorNotice, setSelectedCreatorNotice] = useState<BillingCycle | null>(null);
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [enterpriseSubmitted, setEnterpriseSubmitted] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTeam, setContactTeam] = useState('');
  const [contactNotes, setContactNotes] = useState('');

  const handleEnterpriseSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;
    setEnterpriseSubmitted(true);
  };

  const closeEnterpriseModal = () => {
    setEnterpriseOpen(false);
    setEnterpriseSubmitted(false);
    setContactName('');
    setContactEmail('');
    setContactTeam('');
    setContactNotes('');
  };

  return (
    <section
      id="pricing"
      aria-label="TranscribAI pricing plans"
      className={compact ? 'space-y-6' : 'space-y-7'}
    >
      {/* Header row with editorial title & Monthly / Annual segmented control */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-wide text-[#0E746B]">
            Transparent studio plans
          </p>
          <h2 className="font-serif-editorial text-3xl font-medium tracking-tight text-[#14181F] [text-wrap:balance] sm:text-4xl">
            Simple pricing for every creator.
          </h2>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div
            role="tablist"
            aria-label="Billing interval"
            className="inline-flex items-center gap-1 rounded-xl border border-[#14181F]/10 bg-white/75 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-[#14181F] text-[#FAF8F4]'
                  : 'text-[#596370] hover:text-[#14181F]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billing === 'annual'
                  ? 'bg-[#14181F] text-[#FAF8F4]'
                  : 'text-[#596370] hover:text-[#14181F]'
              }`}
            >
              Annual
            </button>
          </div>
          <p className="font-mono text-[11px] tabular-nums text-[#596370]">
            {billing === 'annual'
              ? 'Billed annually · Save $53.89/yr on Creator'
              : 'Flexible month-to-month · Save 22% with annual billing'}
          </p>
        </div>
      </div>

      {/* 3-Tier Editorial Grid */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        {/* Free Tier */}
        <article className="surface-glass flex flex-col justify-between rounded-2xl border border-[#14181F]/10 p-7 shadow-[0_14px_40px_-28px_rgba(20,24,31,0.14)]">
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs text-[#596370]">For getting started</p>
              <h3 className="font-serif-editorial text-2xl font-medium text-[#14181F]">Free</h3>
            </div>

            <div className="space-y-1 border-b border-[#14181F]/8 pb-5">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-4xl font-medium tracking-tight tabular-nums text-[#14181F]">
                  $0
                </span>
                <span className="text-xs text-[#596370]">
                  / {billing === 'annual' ? 'year' : 'month'}
                </span>
              </div>
              <p className="font-mono text-[11px] tabular-nums text-[#6B7280]">
                No credit card required
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#475261]">
              Get started on your creative journey with text-based editing and give our AI tools a
              spin.
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onStartFree}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#14181F]/15 bg-white/85 px-4 py-2.5 text-sm font-medium text-[#14181F] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E746B] whitespace-nowrap cursor-pointer"
            >
              <span>Start editing for free</span>
              <ArrowRight className="h-4 w-4 text-[#0E746B]" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Creator Tier */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#0E746B]/35 bg-white/92 p-7 shadow-[0_20px_50px_-28px_rgba(14,116,107,0.22)] backdrop-blur-md">
          <div className="space-y-5">
            <div className="flex items-baseline justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#0E746B]">
                  For active creators · Recommended
                </p>
                <h3 className="font-serif-editorial text-2xl font-medium text-[#14181F]">
                  Creator
                </h3>
              </div>
            </div>

            <div className="space-y-1 border-b border-[#14181F]/8 pb-5">
              {billing === 'monthly' ? (
                <>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-4xl font-medium tracking-tight tabular-nums text-[#14181F]">
                      $19.99
                    </span>
                    <span className="text-xs text-[#596370]">/ month</span>
                  </div>
                  <p className="font-mono text-[11px] tabular-nums text-[#0E746B]">
                    Or $185.99 annually ($15.50 / mo)
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-4xl font-medium tracking-tight tabular-nums text-[#14181F]">
                      $185.99
                    </span>
                    <span className="text-xs text-[#596370]">/ year</span>
                  </div>
                  <p className="font-mono text-[11px] tabular-nums text-[#0E746B]">
                    $15.50 / mo billed annually · $19.99 monthly
                  </p>
                </>
              )}
            </div>

            <ul className="space-y-2.5 text-sm text-[#27313D]">
              {CREATOR_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 leading-snug">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0E746B]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-2.5">
            <button
              type="button"
              onClick={() => setSelectedCreatorNotice(billing)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#14181F] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#262D38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E746B] whitespace-nowrap cursor-pointer"
            >
              <span>
                Choose Creator ({billing === 'annual' ? '$185.99/yr' : '$19.99/mo'})
              </span>
            </button>

            {selectedCreatorNotice && (
              <div
                role="status"
                className="flex items-start justify-between gap-2 rounded-lg border border-[#0E746B]/25 bg-[#EEF7F5] px-3 py-2 text-xs text-[#0F3F3B]"
              >
                <span className="leading-relaxed">
                  Creator ({selectedCreatorNotice === 'annual' ? '$185.99/yr' : '$19.99/mo'})
                  selected. Try the studio below right away.
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCreatorNotice(null)}
                  aria-label="Dismiss selection notice"
                  className="rounded p-0.5 opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </article>

        {/* Enterprise Tier */}
        <article className="surface-glass flex flex-col justify-between rounded-2xl border border-[#14181F]/10 p-7 shadow-[0_14px_40px_-28px_rgba(20,24,31,0.14)]">
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs text-[#596370]">For teams &amp; organizations</p>
              <h3 className="font-serif-editorial text-2xl font-medium text-[#14181F]">
                Enterprise
              </h3>
            </div>

            <div className="space-y-1 border-b border-[#14181F]/8 pb-5">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif-editorial text-3xl font-medium text-[#14181F]">
                  Custom
                </span>
              </div>
              <p className="text-[12px] text-[#596370]">Contact for more details</p>
            </div>

            <p className="text-sm leading-relaxed text-[#475261]">
              Contact for more details on custom monthly or annual media volume, shared studio
              workspaces, security reviews, and dedicated production support.
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => setEnterpriseOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#14181F]/15 bg-white/85 px-4 py-2.5 text-sm font-medium text-[#14181F] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E746B] whitespace-nowrap cursor-pointer"
            >
              <span>Contact for more details</span>
            </button>
          </div>
        </article>
      </div>

      {/* Enterprise Contact Modal */}
      {enterpriseOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enterprise-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14181F]/40 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEnterpriseModal();
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-[#14181F]/12 bg-[#FAF8F4] p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#0E746B]">TranscribAI Enterprise</p>
                <h3
                  id="enterprise-modal-title"
                  className="font-serif-editorial text-2xl font-medium text-[#14181F]"
                >
                  Contact for more details
                </h3>
              </div>
              <button
                type="button"
                onClick={closeEnterpriseModal}
                aria-label="Close contact dialog"
                className="rounded-lg p-1.5 text-[#596370] hover:bg-black/5 hover:text-[#14181F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {enterpriseSubmitted ? (
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-[#0E746B]/25 bg-[#EEF7F5] p-4 text-sm text-[#0F3F3B]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0E746B]" />
                  <div className="space-y-1">
                    <p className="font-medium">Inquiry received</p>
                    <p className="text-xs leading-relaxed opacity-90">
                      Thank you, {contactName}. Our Enterprise team will follow up at{' '}
                      <span className="font-medium">{contactEmail}</span> with tailored volume and
                      annual pricing details.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeEnterpriseModal}
                  className="w-full rounded-lg bg-[#14181F] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#262D38] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnterpriseSubmit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="ent-name" className="block text-xs font-medium text-[#27313D]">
                    Full name
                  </label>
                  <input
                    id="ent-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-lg border border-[#14181F]/15 bg-white px-3.5 py-2 text-sm text-[#14181F] focus:border-[#0E746B] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ent-email" className="block text-xs font-medium text-[#27313D]">
                    Work email
                  </label>
                  <input
                    id="ent-email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="alex@studio.com"
                    className="w-full rounded-lg border border-[#14181F]/15 bg-white px-3.5 py-2 text-sm text-[#14181F] focus:border-[#0E746B] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ent-team" className="block text-xs font-medium text-[#27313D]">
                    Estimated seats or monthly hours
                  </label>
                  <input
                    id="ent-team"
                    type="text"
                    value={contactTeam}
                    onChange={(e) => setContactTeam(e.target.value)}
                    placeholder="e.g. 25 editors, 400 media hours / month"
                    className="w-full rounded-lg border border-[#14181F]/15 bg-white px-3.5 py-2 text-sm text-[#14181F] focus:border-[#0E746B] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ent-notes" className="block text-xs font-medium text-[#27313D]">
                    Project needs (optional)
                  </label>
                  <textarea
                    id="ent-notes"
                    rows={3}
                    value={contactNotes}
                    onChange={(e) => setContactNotes(e.target.value)}
                    placeholder="Tell us about your video workflow, SSO, or compliance requirements."
                    className="w-full rounded-lg border border-[#14181F]/15 bg-white px-3.5 py-2 text-sm text-[#14181F] focus:border-[#0E746B] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={closeEnterpriseModal}
                    className="rounded-lg border border-[#14181F]/12 bg-white px-4 py-2 text-xs font-medium text-[#596370] hover:text-[#14181F] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#14181F] px-5 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#262D38] cursor-pointer"
                  >
                    Request details
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
