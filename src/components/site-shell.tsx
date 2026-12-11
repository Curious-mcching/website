import Link from "next/link";
import { Arrow } from "./arrow";
import { SiteNavigation } from "./site-navigation";
import { ContactEntryLink } from "./contact-entry-link";
import { contactLinkedIn } from "@/lib/contact";

export function SiteHeader({ anchorId = "top" }: { anchorId?: string | null }) {
  const HomeLink = anchorId === null ? "a" : Link;
  return (
    <header id={anchorId ?? undefined} className="site-header wrap">
      <HomeLink href={anchorId === null ? "#top" : "/#top"} className="wordmark" aria-label="Michelle Ching home">
        <span className="monogram" aria-hidden="true">
          <span className="monogram-letter">M</span>
          <svg viewBox="0 0 84 76" focusable="false">
            <path d="M71 13C64 8 54 6 43 6C20 6 6 18 6 38C6 58 20 70 43 70C54 70 64 68 71 63" strokeLinecap="round" transform="translate(-12.15 -11.4) scale(1.3)" />
          </svg>
        </span>
        <span className="wordmark-copy"><span className="wordmark-name"><span>Michelle</span><span>Ching</span></span><span className="wordmark-note">Always curious</span></span>
      </HomeLink>
      <SiteNavigation isHome={anchorId === null} />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <span>© Michelle Ching</span>
      <div>
        <ContactEntryLink className="footer-contact">Let’s connect <Arrow /></ContactEntryLink>
        <a href={contactLinkedIn} target="_blank" rel="noreferrer">LinkedIn <span className="sr-only">(opens in a new tab)</span><Arrow diagonal /></a>
        {process.env.NODE_ENV === "development" && <Link href="/studio">Publishing studio <Arrow diagonal /></Link>}
        <a href="#top" className="back-to-top">Back to top <Arrow /></a>
      </div>
    </footer>
  );
}
