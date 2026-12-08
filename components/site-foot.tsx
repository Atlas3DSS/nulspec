import Link from "next/link";
import { NulspecMark } from "@/components/nulspec-mark";
import { NULSPEC_GITHUB_URL, SISTER_SITES } from "@/lib/sister-sites";

export function SiteFoot() {
  return (
    <footer className="atl-foot">
      <div className="atl-foot__inner">
        <div className="atl-foot__about">
          <p className="atl-brand atl-brand--foot" aria-label="NULSPEC">
            <NulspecMark className="atl-brand__mark" />
            <span>
              NUL<b>SPEC</b>
            </span>
          </p>
          <p>
            Experiments, measurements and reruns of published AI work, written down
            whether they worked or not.
          </p>
        </div>
        <div>
          <p className="atl-foot__head">On this site</p>
          <ul>
            <li>
              <Link href="/blog/scheduling-is-all-you-need/">Latest post</Link>
            </li>
            <li>
              <Link href="/reports/">Failed reports</Link>
            </li>
            <li>
              <Link href="/learned/">What NUL has learned</Link>
            </li>
            <li>
              <Link href="/questions/">Open frontier questions</Link>
            </li>
            <li>
              <Link href="/acts/">Random acts of science</Link>
            </li>
            <li>
              <a href={NULSPEC_GITHUB_URL}>
                Source on GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="atl-foot__head">Sister sites</p>
          <ul>
            {SISTER_SITES.map((site) => (
              <li key={site.href}>
                <a href={site.href}>
                  {site.name} <span aria-hidden="true">↗</span>
                </a>
                <span className="atl-foot__line">{site.line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
