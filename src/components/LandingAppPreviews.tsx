import { useState } from 'react';
import { motion } from 'motion/react';
import { CORVANE_SPRING, StageLabel } from './ui/MotionPrimitives';
import { SHOWCASE_EXAMPLES } from '../data/showcaseExamples';

/**
 * Live interactive previews of the actual redesigned Corvane app screens
 * used in the landing page "How it works" section.
 */

export function FindScreenPreview() {
  const [filter, setFilter] = useState<'all' | 'missing'>('missing');
  const rows = [
    { name: 'Halvorsen Plumbing & Heat', town: 'Portland', trade: 'Plumber', hasSite: false, rating: '4.6' },
    { name: 'Mercer Auto Service', town: 'Tacoma', trade: 'Auto repair', hasSite: false, rating: '4.8' },
    { name: 'Northside Dental Care', town: 'Brookline', trade: 'Dental clinic', hasSite: true, rating: '4.7' },
  ];
  const visible = filter === 'missing' ? rows.filter((r) => !r.hasSite) : rows;

  return (
    <div className="rounded-[20px] border border-[#E3E4E7] bg-white p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E3E4E7]">
        <div>
          <p className="text-[15px] font-semibold text-[#17181B]">Find local businesses</p>
          <p className="text-[14px] text-[#5C5F66] tabular-nums">5 credits per search</p>
        </div>
        <div className="flex items-center gap-1" role="tablist" aria-label="Filter businesses">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'missing'}
            onClick={() => setFilter('missing')}
            className={`min-h-[36px] px-3.5 rounded-full text-[13px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
              filter === 'missing' ? 'bg-[#E9EEFC] text-[#1F4BD8]' : 'text-[#5C5F66] hover:text-[#17181B]'
            }`}
          >
            No website
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`min-h-[36px] px-3.5 rounded-full text-[13px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
              filter === 'all' ? 'bg-[#E9EEFC] text-[#1F4BD8]' : 'text-[#5C5F66] hover:text-[#17181B]'
            }`}
          >
            All results
          </button>
        </div>
      </div>

      <div className="divide-y divide-[#E3E4E7]">
        {visible.map((row) => (
          <div key={row.name} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[15px] font-medium text-[#17181B] truncate">{row.name}</p>
              <p className="text-[14px] text-[#5C5F66]">
                {row.town} · {row.trade} · <span className="tabular-nums">{row.rating}</span> rating
              </p>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
              <StageLabel stage={row.hasSite ? 'Drafted' : 'Found'} />
              <span className="text-[14px] font-medium text-[#1F4BD8] whitespace-nowrap">
                {row.hasSite ? 'Open preview' : 'Draft site'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BuildScreenPreview() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const sample = SHOWCASE_EXAMPLES[0];

  return (
    <div className="rounded-[20px] border border-[#E3E4E7] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E3E4E7]">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#17181B] truncate">{sample.businessName}</p>
          <p className="text-[14px] text-[#5C5F66]">Salem · Drafted</p>
        </div>
        <div className="flex items-center gap-1 shrink-0" role="tablist" aria-label="Preview size">
          {(['desktop', 'mobile'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={viewport === mode}
              onClick={() => setViewport(mode)}
              className={`min-h-[36px] px-3.5 rounded-full text-[13px] font-medium capitalize cursor-pointer transition-colors whitespace-nowrap ${
                viewport === mode ? 'bg-[#E9EEFC] text-[#1F4BD8]' : 'text-[#5C5F66] hover:text-[#17181B]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-[1fr_180px] gap-4 items-start">
        <div className="rounded-[14px] border border-[#E3E4E7] bg-[#F5F5F4] p-3 flex justify-center overflow-hidden">
          <motion.img
            layout
            transition={CORVANE_SPRING}
            src={sample.imageUrl}
            alt={sample.imageAlt}
            referrerPolicy="no-referrer"
            className={`rounded-[10px] object-cover object-top ${
              viewport === 'mobile' ? 'w-[140px] aspect-[9/16] max-h-[200px]' : 'w-full aspect-[16/9]'
            }`}
          />
        </div>
        <div className="flex flex-col gap-3">
          <div className="rounded-[14px] border border-[#E3E4E7] p-3 text-[13px] text-[#5C5F66] leading-snug">
            Show morning bake hours above the fold and keep catering inquiries one click away.
          </div>
          <div className="text-[14px] font-medium text-[#1F4BD8]">Publish preview</div>
          <div className="text-[14px] text-[#5C5F66]">Small edit · 3 credits</div>
        </div>
      </div>
    </div>
  );
}

export function PitchScreenPreview() {
  const [tone, setTone] = useState<'plain' | 'short'>('plain');

  return (
    <div className="rounded-[20px] border border-[#E3E4E7] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E3E4E7]">
        <div>
          <p className="text-[15px] font-semibold text-[#17181B]">Pitch draft</p>
          <p className="text-[14px] text-[#5C5F66]">Mercer Auto Service · 7 credits</p>
        </div>
        <div className="flex items-center gap-1" role="tablist" aria-label="Pitch length">
          {(['plain', 'short'] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={tone === option}
              onClick={() => setTone(option)}
              className={`min-h-[36px] px-3.5 rounded-full text-[13px] font-medium capitalize cursor-pointer transition-colors whitespace-nowrap ${
                tone === option ? 'bg-[#E9EEFC] text-[#1F4BD8]' : 'text-[#5C5F66] hover:text-[#17181B]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3 text-[15px]">
        <p className="text-[#5C5F66]">
          <span className="text-[#17181B] font-medium">Subject:</span> A draft website for Mercer Auto Service
        </p>
        <div className="border-t border-[#E3E4E7] pt-3 text-[#17181B] leading-relaxed">
          {tone === 'plain' ? (
            <p>
              Hi Mercer Auto team, I noticed your shop on 4th Street doesn&apos;t have a website yet. I put together a clean draft with brake service details, hours, and a booking button so you can see how it looks on a phone.
            </p>
          ) : (
            <p>
              Hi there — I built a simple draft site for Mercer Auto Service with your services and a booking form. Happy to share the link if you&apos;d like a look.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function PaidScreenPreview() {
  const invoices = [
    { id: 'INV-2041', business: 'Harbor Mill Bakery', town: 'Salem', amount: '$950', stage: 'Paid' as const },
    { id: 'INV-2042', business: 'Mercer Auto Service', town: 'Tacoma', amount: '$1,200', stage: 'Sent' as const },
    { id: 'INV-2043', business: 'Fieldwork Gardens', town: 'Santa Rosa', amount: '$1,450', stage: 'Drafted' as const },
  ];

  return (
    <div className="rounded-[20px] border border-[#E3E4E7] bg-white p-5 sm:p-6">
      <div className="pb-4 border-b border-[#E3E4E7] flex items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-[#17181B]">Money</p>
          <p className="text-[14px] text-[#5C5F66]">Paid is set only when a real invoice is marked paid</p>
        </div>
        <span className="text-[15px] font-semibold text-[#1F4BD8] tabular-nums">$950 paid</span>
      </div>
      <div className="divide-y divide-[#E3E4E7]">
        {invoices.map((inv) => (
          <div key={inv.id} className="py-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[15px] font-medium text-[#17181B] truncate">{inv.business}</p>
              <p className="text-[14px] text-[#5C5F66] tabular-nums">
                {inv.id} · {inv.town}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <StageLabel stage={inv.stage} />
              <span className="text-[15px] font-medium text-[#17181B] tabular-nums w-[68px] text-right">
                {inv.amount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
