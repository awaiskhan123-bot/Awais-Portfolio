import { Github, Linkedin, Facebook, Mail } from 'lucide-react';
import { PROFILE, SOCIALS } from '../data';

const ITEMS = [
  { label: 'GitHub', href: SOCIALS.github, Icon: Github, external: true },
  { label: 'LinkedIn', href: SOCIALS.linkedin, Icon: Linkedin, external: true },
  { label: 'Facebook', href: SOCIALS.facebook, Icon: Facebook, external: true },
  { label: 'Email', href: `mailto:${PROFILE.email}`, Icon: Mail, external: false },
];

export default function Socials() {
  return (
    <ul className="socials">
      {ITEMS.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon size={18} strokeWidth={1.75} />
          </a>
        </li>
      ))}
    </ul>
  );
}
