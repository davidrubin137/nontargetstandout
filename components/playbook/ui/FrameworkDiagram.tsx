'use client';

import { useState } from 'react';
import { type CaseFramework, type FrameworkNode } from '@/lib/playbook-data';

function TreeNode({
  node,
  depth = 0,
}: {
  node: FrameworkNode;
  depth?: number;
}) {
  const hasChildren = node.children && node.children.length > 0;

  const depthColors = [
    'border-red-600 bg-red-50 text-red-600',
    'border-black/10 bg-white text-[#1a1a18]',
    'border-black/[0.06] bg-[#f8f7f5] text-[#615d59]',
    'border-black/[0.06] bg-white text-[#a39e98]',
  ];
  const colorClass = depthColors[Math.min(depth, depthColors.length - 1)];

  return (
    <div className={`${depth > 0 ? 'mt-2' : ''}`}>
      {depth > 0 && (
        <div className="flex items-center mb-1 ml-4">
          <div className={`w-4 h-px ${depth === 1 ? 'bg-red-300' : 'bg-black/[0.06]'}`} />
        </div>
      )}

      <div className={`rounded-lg border px-3 py-2 ${colorClass}`}>
        <p className={`font-semibold text-sm ${depth === 0 ? 'text-base' : ''}`}>
          {node.label}
        </p>
        {node.detail && (
          <p className="text-xs text-[#a39e98] mt-1 leading-relaxed">{node.detail}</p>
        )}
      </div>

      {hasChildren && (
        <div className={`ml-4 pl-4 border-l ${depth === 0 ? 'border-red-200' : 'border-black/[0.06]'}`}>
          {node.children!.map((child) => (
            <TreeNode
              key={child.label}
              node={child}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FrameworkDiagram({ framework }: { framework: CaseFramework }) {
  return (
    <div className="bg-[#f8f7f5] border border-black/[0.06] rounded-2xl p-6 space-y-6">
      <div>
        <h4 className="text-xl font-bold text-[#1a1a18] mb-1">{framework.title}</h4>
        <p className="text-sm text-[#615d59] leading-relaxed">{framework.approach}</p>
      </div>

      <div className="bg-white border border-black/[0.06] rounded-xl px-4 py-3">
        <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-1">When you see this</p>
        <p className="text-sm text-[#615d59]">{framework.when}</p>
      </div>

      <div>
        <p className="text-xs text-red-600 uppercase tracking-wide font-bold mb-3">Framework Structure</p>
        <TreeNode node={framework.root} />
      </div>

      <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
        <p className="text-xs text-red-600 font-bold uppercase tracking-widest mb-2">Pro Tip</p>
        <p className="text-sm text-[#615d59] leading-relaxed">{framework.proTip}</p>
      </div>
    </div>
  );
}

export function CaseTypeSelector({
  caseTypes,
  frameworks,
}: {
  caseTypes: string[];
  frameworks: CaseFramework[];
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedFramework = frameworks.find((f) => f.caseType === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {caseTypes.map((type) => {
          const hasFramework = frameworks.some((f) => f.caseType === type);
          const isActive = selected === type;

          return (
            <button
              key={type}
              onClick={() => setSelected(isActive ? null : type)}
              disabled={!hasFramework}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                isActive
                  ? 'bg-red-600 text-white border border-red-600'
                  : hasFramework
                    ? 'bg-white border border-black/[0.06] text-[#615d59] hover:border-red-300 hover:text-[#1a1a18] shadow-sm cursor-pointer'
                    : 'bg-[#f8f7f5] border border-black/[0.06] text-[#a39e98] cursor-not-allowed'
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      {selectedFramework && (
        <FrameworkDiagram framework={selectedFramework} />
      )}

      {!selected && (
        <p className="text-sm text-[#a39e98] italic">Click a case type to see its framework.</p>
      )}
    </div>
  );
}
