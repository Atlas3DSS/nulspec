import Image from "next/image";
import Link from "next/link";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";
import { lessons, reports } from "@/lib/failed-reports";
import actsData from "@/site-data/random-acts/random-acts.public.json";

const postPath = "/blog/scheduling-is-all-you-need/";

export function SiteHome() {
  return (
    <>
      <SiteTop />
      <main className="home">
        <section className="home__hero">
          <div className="home__hero-inner">
            <p className="eyebrow">Independent / experimental</p>
            <h1 aria-label="AI enthusiasts doing things.">
              AI enthusiasts <span>doing things.</span>
            </h1>
            <p className="home__lede">
              We build, test, compare, and write down the parts worth sharing.
            </p>
            <div className="home__actions">
              <Link className="atl-btn atl-btn--go" href={postPath}>
                Read the latest post
              </Link>
              <Link className="atl-btn" href="/reports/">
                What did not work
              </Link>
            </div>
          </div>
        </section>

        <section className="home__section" aria-labelledby="latest-heading">
          <h2 id="latest-heading">Latest</h2>
          <p className="home__section-lede">
            What we ran most recently, and what failed along the way.
          </p>
          <Link className="post-card" href={postPath}>
            <span className="post-card__image">
              <Image
                src={`${postPath}h3-sparsity-timing.svg`}
                alt="Bar chart comparing wall time across dense and sparse H3 sampling schedules"
                width={1200}
                height={630}
                unoptimized
              />
            </span>
            <span className="post-card__body">
              <span className="post-card__meta">H3 / inference</span>
              <strong>
                Scheduling is all you need: use sparsity to save time while controlling loss.
              </strong>
              <span className="post-card__summary">
                Six fixed-seed sequences show what different sparse and dense attention
                schedules cost in wall time. The outputs are presented together for direct
                comparison.
              </span>
              <span className="post-card__link">Read and watch <span aria-hidden="true">↗</span></span>
            </span>
          </Link>
          <div className="items">
            <Link className="item" href="/reports/">
              <span className="item__badge">Failed reports</span>
              <h3>What did not work</h3>
              <p className="item__figure">{reports.length} records</p>
              <p>
                Partial and null reproductions, failures in our own tools, and papers turned
                away before any compute was spent. Each record says which kind it is.
              </p>
              <span className="item__link">Read the reports <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="item" href="/learned/">
              <span className="item__badge">Lessons</span>
              <h3>What NUL has learned</h3>
              <p className="item__figure">{lessons.length} lessons</p>
              <p>
                What those records taught us about evaluation, released code, automated judges
                and review gates, each linked to the records behind it.
              </p>
              <span className="item__link">Read the lessons <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="item" href="/acts/">
              <span className="item__badge">Free compute</span>
              <h3>Random acts of science</h3>
              <p className="item__figure">{actsData.stats.acts_done} acts done</p>
              <p>
                Research code that is stuck on compute, run for free on our GPUs, with the
                measured result handed back.
              </p>
              <span className="item__link">See the reports <span aria-hidden="true">↗</span></span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFoot />
    </>
  );
}
