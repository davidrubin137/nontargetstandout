import { ReactNode } from 'react';

type Props = {
  label?: string;
  children: ReactNode;
  variant?: 'default' | 'key';
};

export default function InsiderTip({ label, children, variant = 'default' }: Props) {
  const isKey = variant === 'key';
  return (
    <div
      className={`rounded-xl p-5 ${
        isKey
          ? 'bg-red-50 border-2 border-red-300'
          : 'bg-red-50 border border-red-200'
      }`}
    >
      {label && (
        <p
          className="text-xs font-bold uppercase tracking-widest mb-2 text-red-600"
        >
          {label}
        </p>
      )}
      <div className="text-[#615d59] leading-relaxed text-sm">{children}</div>
    </div>
  );
}
