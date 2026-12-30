import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp, FaBluesky, FaXTwitter } from "react-icons/fa6";
import SmokeWindFooter from "./smoke";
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
    idle: "text-white bg-black border-black dark:border-white/30",
    hover: "hover:bg-transparent hover:text-black dark:hover:bg-white/80",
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

const heading = "border-primary mb-4 -ml-5 border-l-2 pl-5 text-sm font-semibold uppercase tracking-wider";

export default function FooterStandard() {
  return (
    <SmokeWindFooter className="mt-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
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

        <div className="grid w-full grid-cols-2 items-start gap-8 sm:px-5 lg:col-span-3">
          <div>
            <h3 className={heading}>Navigation</h3>
            <ul className="space-y-3">
              {navLinks.map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-sm text-muted-foreground transition-colors hover:text-transparent">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>Connect</h3>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
              Have a project in mind? Let’s build something great together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-85">
              Get in touch →
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto h-px w-full max-w-6xl shrink-0 bg-linear-to-r from-transparent via-slate-500 to-transparent" />
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-2 py-4 text-xs text-muted-foreground sm:flex-row md:text-sm">
        <p>© 2026 Unain. All rights reserved.</p>
        <p>
          Designed and built by <span className="font-semibold italic text-foreground">Unain</span>
        </p>
      </div>
    </SmokeWindFooter>
  );
}