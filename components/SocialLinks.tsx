import { SOCIAL_LINKS } from '@/lib/social-config';

export default function SocialLinks({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const padding = size === 'sm' ? 'p-2' : 'p-2.5';

  return (
    <div className="flex items-center gap-2">
      {SOCIAL_LINKS.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          className={`${padding} rounded-lg border border-black/[0.06] bg-white text-[#615d59] hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all`}
        >
          <svg className={iconSize} viewBox="0 0 24 24" fill="currentColor" dangerouslySetInnerHTML={{ __html: link.icon }} />
        </a>
      ))}
    </div>
  );
}
