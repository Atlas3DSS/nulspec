import type { Metadata } from "next";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";
import publicData from "@/site-data/random-acts/random-acts.public.json";
import { ActsDashboard, type ActsDoc } from "./acts-dashboard";
import styles from "./acts.module.css";

export const dynamic = "force-static";

const description =
  "Research code that is stuck on compute, run for free on our GPUs, with the measured result handed back.";

export const metadata: Metadata = {
  title: "Random acts of science",
  description,
  alternates: { canonical: "/acts/" },
  openGraph: { title: "Random acts of science", description, url: "/acts/" },
};

export default function ActsPage() {
  return (
    <>
      <SiteTop />
      <main className={styles.page}>
        <ActsDashboard initial={publicData as ActsDoc} />
      </main>
      <SiteFoot />
    </>
  );
}
