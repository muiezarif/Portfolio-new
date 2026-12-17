import Link from "next/link";
import s from "../styles/site.module.css";
import { SITE, whatsappHref } from "../lib/site";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon, XIcon } from "./Icons";

const social = [
  { href: SITE.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: SITE.x, label: "X", Icon: XIcon },
  { href: SITE.github, label: "GitHub", Icon: GitHubIcon },
  { href: whatsappHref, label: "WhatsApp", Icon: WhatsAppIcon },
  { href: `mailto:${SITE.email}`, label: "Email", Icon: MailIcon },
].filter((l) => l.href);

const Footer = () => (
  <footer className={s.footer}>
    <div className={s.footerInner}>
      <div>
        <p className={s.footerName}>Muiez Arif</p>
        <p className={s.footerLine}>MVPs and part-time CTO work for founders. Based in Pakistan, working with UK, EU and US teams.</p>
      </div>
      <nav className={s.footerNav} aria-label="Footer">
        <Link href="/#services">Services</Link>
        <Link href="/portfolio">Work</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <div className={s.social}>
        {social.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>
    <p className={s.copyright}>&copy; {new Date().getFullYear()} Muiez Arif</p>
  </footer>
);

export default Footer;
