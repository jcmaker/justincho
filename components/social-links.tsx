import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { SOCIAL } from "@/content";

const links = [
  { href: SOCIAL.github, label: "GitHub", Icon: Github },
  { href: SOCIAL.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: SOCIAL.instagram, label: "Instagram", Icon: Instagram },
  { href: SOCIAL.email, label: "Email", Icon: Mail },
] as const;

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2">
      {links.map(({ href, label, Icon }) => (
        <Link
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          aria-label={label}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-gray-500 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Icon size={18} aria-hidden />
        </Link>
      ))}
    </div>
  );
}
