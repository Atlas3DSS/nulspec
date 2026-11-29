import Link from "next/link";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";

export default function NotFound() {
  return (
    <>
      <SiteTop />
      <main className="not-found">
        <p className="eyebrow">404</p>
        <h1>Nothing here.</h1>
        <Link className="atl-btn not-found__link" href="/">Return home</Link>
      </main>
      <SiteFoot />
    </>
  );
}
