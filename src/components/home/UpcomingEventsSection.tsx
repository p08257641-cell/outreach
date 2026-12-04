import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowUpRight,
  BookOpen,
  Users,
  FileText,
  Smartphone,
  Copy,
  Check,
} from "lucide-react";

import { upcomingEvents } from "@/data/upcomingEvents";
import AnimatedText from "@/components/ui/AnimatedText";

export default function UpcomingEventsSection() {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyMoMo = () => {
    navigator.clipboard?.writeText("0530469681");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="partner"
      aria-labelledby="partner-title"
      className="scroll-mt-24 bg-blue-smoke-50 py-16 sm:py-24 lg:py-28"
    >
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedText>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-clear-sky-600">
              Stay Connected
            </p>
          </AnimatedText>

          <AnimatedText delay={0.08}>
            <h2
              id="partner-title"
              className="mt-4 text-3xl font-black tracking-[-0.045em] text-blue-smoke-900 min-[400px]:text-4xl sm:text-5xl"
            >
              Become a{" "}
              <span className="text-clear-sky">Partner.</span>
            </h2>
          </AnimatedText>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-light">
            Partner with us as we place God&apos;s Word into the hands of
            new believers and transform young lives.
          </p>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.map((event, index) => (
              <motion.article
                key={event.id}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 35 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: reducedMotion ? 0 : index * 0.1,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-blue-smoke-100 bg-white shadow-[0_8px_30px_rgba(14,58,134,0.05)] transition-shadow duration-300 hover:shadow-[0_20px_55px_rgba(14,58,134,0.12)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-blue-smoke-900">
                  <img
                    src={event.image}
                    alt={`${event.title} event poster`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-smoke-950/45 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full bg-fresh-yellow px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-blue-smoke-950">
                    Upcoming
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold tracking-tight text-blue-smoke-900">
                    {event.title}
                  </h3>

                  <div className="mt-5 space-y-3 text-sm text-ink-light">
                    <p className="flex items-center gap-3">
                      <CalendarDays className="h-4 w-4 shrink-0 text-clear-sky-600" />
                      {event.date}
                    </p>

                    <p className="flex items-center gap-3">
                      <Clock3 className="h-4 w-4 shrink-0 text-clear-sky-600" />
                      {event.time}
                    </p>

                    <p className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 shrink-0 text-clear-sky-600" />
                      {event.location}
                    </p>
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-7 text-ink-light">
                    {event.description}
                  </p>

                  <a
                    href={event.registrationUrl || "#contact"}
                    target={
                      event.registrationUrl?.startsWith("https://")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      event.registrationUrl?.startsWith("https://")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-7 inline-flex items-center justify-between gap-3 rounded-full bg-clear-sky px-6 py-3.5 text-sm font-bold text-white transition hover:bg-clear-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clear-sky"
                  >
                    {event.registrationUrl
                      ? "Register / Learn More"
                      : "Enquire About Event"}

                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[28px] border border-blue-smoke-100 bg-white shadow-[0_14px_45px_rgba(14,58,134,0.08)] sm:mt-12"
          >
            <div className="grid items-center lg:grid-cols-[1.05fr_0.95fr]">
              <div className="bg-blue-smoke-950 p-3 sm:p-4">
                <img
                  src="/events/1-bag-1-soul.jpg"
                  alt="1 Bag. 1 Soul. — Sponsor a Bible, Convert Companion, and Gospel Tract for GH₵40. MoMo Number: 0530469681, Reference: IBP"
                  loading="lazy"
                  className="h-auto w-full rounded-[20px] object-contain"
                />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <span className="inline-flex w-fit items-center rounded-full bg-clear-sky-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-clear-sky-600">
                  Outreach Campaign
                </span>

                <h3 className="mt-4 text-3xl font-black tracking-tight text-blue-smoke-900 sm:text-4xl">
                  1 Bag. <span className="text-clear-sky">1 Soul.</span>
                </h3>

                <p className="mt-4 text-base leading-7 text-ink-light">
                  Your gift can put God&apos;s Word into the hands of someone
                  searching for hope. For just{" "}
                  <span className="font-extrabold text-blue-smoke-900">
                    GH₵40
                  </span>
                  , you can sponsor one bag for one soul.
                </p>

                <div className="mt-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-smoke-800">
                    Each Bag Contains:
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm font-semibold text-blue-smoke-900">
                    <li className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-clear-sky-50 text-clear-sky-600">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                      </span>
                      A Bible
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-clear-sky-50 text-clear-sky-600">
                        <Users className="h-4 w-4" aria-hidden="true" />
                      </span>
                      A Convert Companion
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-clear-sky-50 text-clear-sky-600">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      </span>
                      Gospel Tract
                    </li>
                  </ul>
                </div>

                <div className="mt-6 rounded-2xl border border-blue-smoke-100 bg-blue-smoke-50/70 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-smoke-900 text-fresh-yellow">
                        <Smartphone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-clear-sky-600">
                          MoMo Number
                        </p>
                        <p className="text-lg font-black tracking-wide text-blue-smoke-900">
                          0530469681
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyMoMo}
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-smoke-200 bg-white px-3.5 py-2 text-xs font-bold text-blue-smoke-900 transition hover:border-clear-sky hover:text-clear-sky-600"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-grass-green" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Number
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-3 border-t border-blue-smoke-100 pt-3 text-sm font-semibold text-ink-light">
                    Reference:{" "}
                    <span className="font-extrabold text-blue-smoke-900">
                      IBP
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowUpRight,
  BookOpen,
  Users,
  FileText,
  Smartphone,
  Copy,
  Check,
} from "lucide-react";

import { upcomingEvents } from "@/data/upcomingEvents";
import AnimatedText from "@/components/ui/AnimatedText";

export default function UpcomingEventsSection() {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyMoMo = () => {
    navigator.clipboard?.writeText("0530469681");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="partner"
      aria-labelledby="partner-title"
      className="scroll-mt-24 bg-blue-smoke-50 py-16 sm:py-24 lg:py-28"
    >
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedText>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-clear-sky-600">
              Stay Connected
            </p>
          </AnimatedText>

          <AnimatedText delay={0.08}>
