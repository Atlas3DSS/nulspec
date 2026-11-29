import Link from "next/link";
import { NulspecMark } from "@/components/nulspec-mark";
import { SISTER_SITES, SITE_SECTIONS } from "@/lib/sister-sites";

// The top bar on the main Atlas site shows the two most relevant sister links; the footer lists all.
const TOP_SISTERS = SISTER_SITES.slice(0, 2);

function Links() {
  return (
    <>
      <ul className="atl-nav">
        {SITE_SECTIONS.map((section) => (
          <li key={section.href}>
            <Link href={section.href}>{section.name}</Link>
          </li>
        ))}
      </ul>
      <ul className="atl-sisters">
        {TOP_SISTERS.map((site) => (
          <li key={site.href}>
            <a href={site.href}>
              {site.name} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function SiteTop() {
  return (
    <header className="atl-top">
      <Link className="atl-brand" href="/" aria-label="NULSPEC home">
        <NulspecMark className="atl-brand__mark" />
        <span>
          NUL<b>SPEC</b>
        </span>
      </Link>
      <nav className="atl-top__wide" aria-label="Primary">
        <Links />
      </nav>
      {/* Narrow screens get the same links in a disclosure, so the menu works without scripts. */}
      <details className="atl-top__menu">
        <summary>Menu</summary>
        <nav aria-label="Primary, menu">
          <Links />
        </nav>
      </details>
    </header>
  );
}
