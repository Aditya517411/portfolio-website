import {
  FiGithub, FiLinkedin, FiMail, FiYoutube,
} from 'react-icons/fi';
import {
  SiGitlab, SiTryhackme, SiHackthebox, SiDiscord, SiMedium, SiX, SiDevdotto, SiStackoverflow, SiInstagram, SiFacebook,
} from 'react-icons/si';
import type { SocialLink } from '@/lib/types';

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
  youtube: FiYoutube,
  gitlab: SiGitlab,
  tryhackme: SiTryhackme,
  hackthebox: SiHackthebox,
  discord: SiDiscord,
  medium: SiMedium,
  twitter: SiX,
  x: SiX,
  'dev.to': SiDevdotto,
  devto: SiDevdotto,
  stackoverflow: SiStackoverflow,
  instagram: SiInstagram,
  facebook: SiFacebook,
};

export default function SocialIcons({ links, size = 18 }: { links: SocialLink[]; size?: number }) {
  const enabled = links.filter((l) => l.enabled).sort((a, b) => a.order - b.order);
  if (!enabled.length) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {enabled.map((link) => {
        const Icon = ICONS[link.platform.toLowerCase()] || FiGithub;
        return (
          <a
            key={link._id}
            href={link.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={link.platform}
            className="glass grid h-10 w-10 place-items-center rounded-full text-ink transition hover:-translate-y-0.5 hover:text-accent2 hover:shadow-glow"
          >
            <Icon size={size} />
          </a>
        );
      })}
    </div>
  );
}
