import Link from "next/link";
import { ai } from "@/content/ai";
import { creatorPages, creatorPath } from "@/content/creatorPages";
import { guidesIndex } from "@/content/guides";
import { seoPage } from "@/content/seoPage";
import { bookingHref, linkProps, links, site, whatsappHref } from "@/content/site";
import s from "./Footer.module.css";

export function Footer() {
  const wa = whatsappHref();
  return (
    <footer className={`${s.footer} on-dark spec`} data-footer>
      <div className="dots" aria-hidden="true" />
      <div className={s.glow} aria-hidden="true" />
      <p className={s.kicker}>{site.footer.kicker}</p>
      <a {...linkProps(bookingHref())} className={s.giant}>
        {site.footer.giant}
        <span className={s.arrow} aria-hidden="true">
          ↗
        </span>
      </a>
      <nav aria-label="Websites" className={s.sites}>
        <Link href="/services/websites">Websites for creators</Link>
        {creatorPages.map((p) => (
          <Link key={p.slug} href={creatorPath(p.slug)}>
            {p.short}
          </Link>
        ))}
        <Link href={seoPage.path}>{seoPage.short}</Link>
        <Link href={guidesIndex.path}>{guidesIndex.label}</Link>
        <Link href="/faq">FAQ</Link>
      </nav>
      <div className={s.bottom}>
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <ul className={s.links}>
          <li>
            <Link href={ai.path}>{ai.footerLink}</Link>
          </li>
          <li>
            <a {...linkProps(links.email)}>Email</a>
          </li>
          {wa && (
            <li>
              <a {...linkProps(wa)}>WhatsApp</a>
            </li>
          )}
          <li>
            <a {...linkProps(links.linkedin)}>LinkedIn</a>
          </li>
          <li>
            <a {...linkProps(links.github)}>GitHub</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
