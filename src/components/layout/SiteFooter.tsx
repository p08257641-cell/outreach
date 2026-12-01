import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Send,
  ArrowUp,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { siteConfig } from "@/data/site";
import { footerNav } from "@/data/navigation";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const location = useLocation();

  const socials = [
    { label: "Facebook", href: siteConfig.social.facebook, icon: Facebook },
    { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
    { label: "TikTok", href: siteConfig.social.tiktok, icon: TikTokIcon },
    { label: "YouTube", href: siteConfig.social.youtube, icon: Youtube },
    {
      label: "WhatsApp Channel",
      href: siteConfig.social.whatsapp,
      icon: MessageCircle,
    },
    {
      label: "Telegram Channel",
      href: siteConfig.social.telegram,
      icon: Send,
    },
  ].filter((social) => Boolean(social.href));

  const scrollSameSection = (href: string) => {
    if (href.startsWith("/#") && location.pathname === "/" && location.hash === href.slice(1)) {
      document.getElementById(href.slice(2))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-blue-smoke-900 text-blue-smoke-100">
      <div className="container-wide py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">

          {/* Organization Information */}
          <div>
            {/* White Footer Logo */}
            <div className="mb-6">
              <Link
                to="/"
                aria-label="Ephesus School Outreach Home"
                className="inline-flex items-center"
              >
                <img
                  src="/images/ephesus-logo-white.png"
                  alt="Ephesus School Outreach"
                  width={200}
                  height={80}
                  loading="lazy"
                  className="h-16 w-auto max-w-[200px] object-contain"
                />
              </Link>
            </div>

            <p className="max-w-sm text-sm leading-7 text-blue-smoke-200">
              {siteConfig.shortDescription}
            </p>

            {/* Social Media */}
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-smoke text-blue-smoke-100 transition duration-300 hover:-translate-y-1 hover:bg-clear-sky hover:text-white"
                >
                  <social.icon
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Explore
            </h3>

            <ul className="space-y-3 text-sm">
              {footerNav.explore.map((link) => (
                <li key={`${link.label}-${link.to}`}>
                  <Link
                    to={link.to}
                    onClick={() => scrollSameSection(link.to)}
                    className="text-blue-smoke-200 transition duration-200 hover:text-fresh-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Resources
            </h3>

            <ul className="space-y-3 text-sm">
              {footerNav.resources.map((link) => (
                <li key={`${link.label}-${link.to}`}>
                  <Link
                    to={link.to}
                    onClick={() => scrollSameSection(link.to)}
                    className="text-blue-smoke-200 transition duration-200 hover:text-fresh-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </h3>

            <ul className="space-y-4 text-sm text-blue-smoke-200">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-fresh-yellow"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.address}</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-fresh-yellow"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-fresh-yellow"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.emailHref}
                  className="break-all transition hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>

            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-blue-smoke pt-8 sm:flex-row">
          <p className="text-center text-sm text-blue-smoke-300 sm:text-left">
            © {year} {siteConfig.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-2 rounded-full bg-blue-smoke px-5 py-2.5 text-sm text-blue-smoke-100 transition duration-300 hover:bg-clear-sky hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
