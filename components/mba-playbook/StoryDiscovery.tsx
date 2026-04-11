import { BRAINSTORM_QUESTIONS, PRINCIPLES } from '@/lib/mba-playbook-data';
import SectionWrapper from '../playbook/SectionWrapper';
import HoverCard from '../playbook/ui/HoverCard';
import InsiderTip from '../playbook/ui/InsiderTip';

const FEATURED_PRINCIPLES = ['02', '03', '04'];

export default function StoryDiscovery() {
  const featured = PRINCIPLES.filter((p) => FEATURED_PRINCIPLES.includes(p.number));

  return (
    <SectionWrapper id="discovery" number="04" title="Story Discovery">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          Every essay I got right started with a brainstorm, not a draft. Every essay I got wrong started with a
          draft. The hours I spent pressure-testing story ideas before writing a word were the highest-leverage
          hours in my entire application.
        </p>
      </div>

      <InsiderTip label="How I almost killed my Booth personal essay">
        <p>
          My first personal essay was about winning a wrestling match. I thought it showed grit. What it actually
          showed was me, alone, winning at something — no other person in the scene, no growth, no real EQ. I almost
          submitted it. I scrapped it and rebuilt around a moment with another person (a kid who cold-emailed me for
          mentorship) where I realized my "helping" had always been about me. That version got me in.
        </p>
        <p className="mt-2">
          The lesson: the right story does not usually come first. Brainstorm hard enough to notice when your first
          idea is not the right one.
        </p>
      </InsiderTip>

      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">The five questions I ran every story idea through</h3>
        <div className="space-y-3">
          {BRAINSTORM_QUESTIONS.map((question, i) => (
            <HoverCard key={i} className="p-4 flex gap-4 items-start">
              <span className="text-red-600 font-bold text-sm tabular-nums shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-sm text-[#1a1a18] leading-relaxed">{question}</p>
            </HoverCard>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">The principles behind the brainstorm</h3>
        <div className="space-y-3">
          {featured.map((p) => (
            <div
              key={p.number}
              className="rounded-xl border border-red-200 bg-red-50/40 p-5"
            >
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-red-600 font-bold text-xs tabular-nums">{p.number}</span>
                <p className="font-semibold text-[#1a1a18]">{p.title}</p>
              </div>
              <p className="text-sm text-[#615d59] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
