import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  Headphones,
  Play,
  Send,
  Youtube,
  Sparkles,
} from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";
import { aboutImages } from "@/data/images";

export default function Listen() {
  return (
    <>
      <SEOHead
        title="Listen & Watch Our Messages | Ephesus School Outreach"
        description="Stream audio teachings on our Telegram channel and watch video messages on our YouTube channel."
        path="/listen"
      />

      <PageHero
        eyebrow="Audio & Video Messages"
        title="Listen & Watch"
        subtitle="Access life-changing messages, recorded teachings, and outreach highlights from Ephesus Missions & Outreach."
        image={aboutImages.community}
      />

      <section className="section-padding bg-blue-smoke-50/50 py-16 sm:py-24">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
              {/* Telegram Audio Channel Card */}
              <div className="flex flex-col justify-between rounded-[28px] border border-clear-sky-200 bg-white p-7 shadow-[0_12px_40px_rgba(14,58,134,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(54,117,226,0.14)] sm:p-9">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-clear-sky-50 text-clear-sky-600 shadow-sm">
                      <Headphones className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-clear-sky-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-clear-sky-600">
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      Audio Channel
                    </span>
                  </div>

                  <h2 className="mt-6 text-2xl font-black tracking-tight text-blue-smoke-900 sm:text-3xl">
                    Listen on Telegram
                  </h2>

                  <p className="mt-3 text-base leading-7 text-ink-light">
                    Join our official Telegram channel to stream and download full
                    audio sermons, school outreach ministrations, prayer sessions,
                    and spirit-filled audio recordings anytime, anywhere.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-blue-smoke-800">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-clear-sky" />
                      Free audio message downloads
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-clear-sky" />
                      Instant notification of new recordings
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-clear-sky" />
                      Offline listening support in Telegram
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-blue-smoke-100">
                  <a
                    href={siteConfig.social.telegram || "https://t.me/+pquaVSoSaEYyNzRk"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-clear-sky px-6 py-3.5 text-base font-extrabold text-white shadow-[0_12px_35px_rgba(54,117,226,0.28)] transition hover:bg-clear-sky-600"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Join Telegram Audio Channel
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* YouTube Video Channel Card */}
              <div className="flex flex-col justify-between rounded-[28px] border border-blue-smoke-200 bg-white p-7 shadow-[0_12px_40px_rgba(14,58,134,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(14,58,134,0.12)] sm:p-9">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-burgundy-50 text-burgundy shadow-sm">
                      <Youtube className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-burgundy-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-burgundy">
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      Video Channel
                    </span>
                  </div>

                  <h2 className="mt-6 text-2xl font-black tracking-tight text-blue-smoke-900 sm:text-3xl">
                    Watch on YouTube
                  </h2>

                  <p className="mt-3 text-base leading-7 text-ink-light">
                    Watch school outreach recaps, assembly video messages,
                    inspiring student testimonies, worship moments, and teachings
                    on our official YouTube channel.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-blue-smoke-800">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                      School outreach video recaps
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                      Student testimonies and stories
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                      Full assembly presentations
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-blue-smoke-100">
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-blue-smoke px-6 py-3.5 text-base font-extrabold text-white shadow-[0_12px_35px_rgba(14,58,134,0.25)] transition hover:bg-clear-sky"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    Watch on YouTube
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Read Message Summaries Callout */}
            <div className="mt-10 overflow-hidden rounded-[26px] border border-blue-smoke-100 bg-white p-7 text-center shadow-[0_10px_35px_rgba(14,58,134,0.04)] sm:p-9">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-clear-sky-600">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Prefer Reading?
              </span>
              <h3 className="mt-3 text-2xl font-black text-blue-smoke-900">
                Read Message Summaries & Takeaways
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-ink-light">
                Browse our blog for written summaries, key scriptures, and practical lessons from our outreach sessions across campuses.
              </p>
              <div className="mt-6">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 rounded-full border border-blue-smoke-200 bg-blue-smoke-50 px-6 py-3 text-sm font-bold text-blue-smoke-900 transition hover:bg-clear-sky hover:text-white"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Go to Message Summaries (Blog)
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
