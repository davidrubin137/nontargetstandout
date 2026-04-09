import { ReactNode } from 'react';

type Props = {
  subject: string;
  from?: string;
  body: ReactNode;
};

export default function EmailCard({ subject, from, body }: Props) {
  return (
    <div className="bg-[#f8f7f5] border border-black/[0.06] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="border-b border-black/[0.06] px-5 py-3 space-y-1">
        {from && (
          <div className="flex gap-3 items-baseline">
            <span className="text-xs text-[#a39e98] uppercase tracking-wide w-14 shrink-0">From</span>
            <span className="text-sm text-[#615d59]">{from}</span>
          </div>
        )}
        <div className="flex gap-3 items-baseline">
          <span className="text-xs text-[#a39e98] uppercase tracking-wide w-14 shrink-0">Subject</span>
          <span className="text-sm text-[#1a1a18] font-medium">{subject}</span>
        </div>
      </div>
      {/* Body */}
      <div className="px-5 py-4 font-mono text-sm text-[#615d59] leading-relaxed whitespace-pre-wrap">
        {body}
      </div>
    </div>
  );
}
