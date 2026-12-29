import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp, FaBluesky, FaXTwitter } from "react-icons/fa6";
import Logo from "./logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Templates", href: "/templates" },
  { name: "Projects", href: "/project" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/unainr",
    idle: "text-white bg-[#24292e] border-[#24292e]",
    hover: "hover:bg-transparent hover:text-foreground hover:border-foreground/30",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-unain7/",
    idle: "text-white bg-[#0A66C2] border-[#0A66C2]",
    hover: "hover:bg-transparent hover:text-[#0A66C2] hover:border-[#0A66C2]/50",
  },
  {
    icon: FaXTwitter,
    label: "X",
    href: "https://x.com/VioCodes_",
    idle: "text-white bg-black border-black dark:bg-black dark:text-white dark:border-white/30",
    hover: "hover:bg-transparent hover:text-foreground hover:border-foreground/30 dark:hover:text-black dark:hover:bg-white/80  dark:hover:border-white/30",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/viocodes_",
    idle: "text-white bg-[#E1306C] border-[#E1306C]",
    hover: "hover:bg-transparent hover:text-[#E1306C] hover:border-[#E1306C]/50",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: "https://wa.me/923089469544",
    idle: "text-white bg-[#25D366] border-[#25D366]",
    hover: "hover:bg-transparent hover:text-[#25D366] hover:border-[#25D366]/50",
  },
  {
    icon: FaBluesky,
    label: "Bluesky",
    href: "https://bsky.app/profile/unainr.bsky.social",
    idle: "text-white bg-[#0085ff] border-[#0085ff]",
    hover: "hover:bg-transparent hover:text-[#0085ff] hover:border-[#0085ff]/50",
  },
];

const heading = "mb-5 text-sm font-semibold text-foreground";
const linkStyle = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export default function FooterStandard() {
  return (
    <footer className="relative mt-20 w-full overflow-hidden border-t border-border px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1.5fr]">
          <div className="space-y-6">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Building thoughtful digital experiences with clean code and sharp design.
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ icon: Icon, label, href, idle, hover }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex size-9 items-center justify-center rounded-lg border transition-all duration-200 hover:scale-110 ${idle} ${hover}`}>
                  <Icon className="size-3.75" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className={heading}>Navigation</h3>
            <ul className="space-y-3">
              {navLinks.map(({ name, href }) => (
                <li key={name}>
                  <Link href={href} className={linkStyle}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={heading}>Have a project in mind?</h3>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Tell me what you need and let’s build something great together.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-linear-to-r from-blue-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 UNAIN All rights reserved.</p>
          <p>Designed and built by Unain</p>
        </div>

        {/* large name in the background, always fits the width */}
        <svg aria-hidden viewBox="0 0 1000 150" className="pointer-events-none w-full select-none">
          <defs>
            <linearGradient id="footer-name" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="500"
            y="140"
            textAnchor="middle"
            textLength="700"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#footer-name)"
            className="text-[170px] font-bold uppercase tracking-tighter">
            Unain
          </text>
        </svg>
      </div>
    </footer>
  );
}