import { Step } from '@/lib/playbook-data';

type Props = {
  steps: Step[];
};

export default function StepList({ steps }: Props) {
  return (
    <ol className="space-y-0">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <li key={step.number} className="flex gap-4">
            {/* Left: number + connector line */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                <span className="text-red-600 font-bold text-xs">{step.number}</span>
              </div>
              {!isLast && <div className="w-px flex-1 bg-black/[0.06] mt-1 mb-1" />}
            </div>
            {/* Right: content */}
            <div className={`pb-8 ${isLast ? '' : ''}`}>
              <p className="font-semibold text-[#1a1a18] text-sm leading-tight mt-1">{step.title}</p>
              <p className="text-[#615d59] text-sm leading-relaxed mt-1">{step.description}</p>
              {step.subNote && (
                <p className="text-[#a39e98] text-xs italic mt-2 leading-relaxed">{step.subNote}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
