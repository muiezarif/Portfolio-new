import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import s from "../styles/site.module.css";
import { bookingHref, bookingIsExternal } from "../lib/site";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

const Navbar = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on("routeChangeStart", close);
    router.events.on("hashChangeStart", close);
    return () => {
      router.events.off("routeChangeStart", close);
      router.events.off("hashChangeStart", close);
    };
  }, [router.events]);

  return (
    <header className={s.header}>
      <nav className={s.nav} aria-label="Main">
        <Link href="/" className={s.wordmark}>
          Muiez Arif
        </Link>

        <button
          type="button"
          className={s.menuButton}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="nav-links"
        >
          {open ? "Close" : "Menu"}
        </button>

        <div id="nav-links" className={`${s.navLinks} ${open ? s.navLinksOpen : ""}`}>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={router.pathname === l.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={bookingHref}
            className={`${s.button} ${s.buttonSmall}`}
            onClick={() => setOpen(false)}
            {...(bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            Book a call
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
