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
