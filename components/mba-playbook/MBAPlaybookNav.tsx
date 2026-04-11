'use client';

import { useEffect, useState } from 'react';
import { MBA_SECTIONS } from '@/lib/mba-playbook-data';

export function MBAPlaybookSidebar() {
  const [activeId, setActiveId] = useState<string>(MBA_SECTIONS[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    MBA_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav className="space-y-1">
      {MBA_SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors group ${
              isActive
                ? 'text-[#1a1a18] bg-red-50'
                : 'text-[#a39e98] hover:text-[#615d59] hover:bg-[#f8f7f5]'
            }`}
          >
            <span
              className={`text-xs font-bold tabular-nums transition-colors ${
                isActive ? 'text-red-600' : 'text-[#a39e98] group-hover:text-[#615d59]'
              }`}
            >
              {section.number}
            </span>
            <span className={isActive ? 'text-[#1a1a18]' : ''}>{section.label}</span>
            {isActive && (
              <span className="ml-auto w-1 h-4 bg-red-600 rounded-full" />
            )}
          </a>
        );
      })}
    </nav>
  );
}

export function MBAPlaybookMobileNav() {
  return (
    <div className="lg:hidden sticky top-0 z-10 border-b border-black/[0.06] bg-white/95 backdrop-blur">
      <div className="flex overflow-x-auto gap-2 px-4 py-3 scrollbar-hide">
        {MBA_SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 px-3 py-1.5 rounded-full border border-black/[0.06] bg-[#f8f7f5] text-xs text-[#615d59] hover:text-[#1a1a18] hover:border-black/10 transition-colors whitespace-nowrap"
          >
            <span className="text-red-600 font-bold mr-1">{section.number}</span>
            {section.label}
          </a>
        ))}
      </div>
    </div>
  );
}
