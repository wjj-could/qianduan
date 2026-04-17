"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, Send, Sparkles } from "lucide-react";
import MobileMenu from "./mobile-drawer";
import SectionTitle from "./section-title";
import TiltCard from "./tilt-card";
import {
  collabSection,
  contactSection,
  heroContent,
  Locale,
  navItems,
  pickLocale,
  projects,
  projectsSection,
  skillsSection,
  uiText,
} from "@/lib/data";

const CIRCLE_SIZE = 220;
const CIRCLE_RADIUS = CIRCLE_SIZE / 2;
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const parseMetricValue = (raw: string) => {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { isNumeric: false as const, raw: trimmed };
  }

  const [, prefix, numeric, suffix] = match;
  const target = Number(numeric);

  if (Number.isNaN(target)) {
    return { isNumeric: false as const, raw: trimmed };
  }

  return {
    isNumeric: true as const,
    prefix,
    suffix,
    target,
    decimals: numeric.includes(".") ? numeric.split(".")[1].length : 0,
  };
};

const formatMetricValue = (
  prefix: string,
  value: number,
  suffix: string,
  decimals: number
) => `${prefix}${decimals > 0 ? value.toFixed(decimals) : Math.round(value)}${suffix}`;

function AnimatedMetricValue({ value }: { value: string }) {
  const valueRef = useRef<HTMLDivElement>(null);
  const inView = useInView(valueRef, { once: true, amount: 0.55 });
  const parsed = useMemo(() => parseMetricValue(value), [value]);

  const [display, setDisplay] = useState(() => {
    if (!parsed.isNumeric) return parsed.raw;
    return formatMetricValue(parsed.prefix, 0, parsed.suffix, parsed.decimals);
  });

  useEffect(() => {
    if (!parsed.isNumeric) {
      setDisplay(parsed.raw);
      return;
    }

    if (!inView) {
      setDisplay(formatMetricValue(parsed.prefix, 0, parsed.suffix, parsed.decimals));
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.target * eased;

      setDisplay(formatMetricValue(parsed.prefix, current, parsed.suffix, parsed.decimals));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, parsed]);

  return (
    <div ref={valueRef} className="text-6xl font-black leading-none tracking-tight">
      {display}
    </div>
  );
}

function CollabServiceCard({
  service,
  idx,
  locale,
}: {
  service: (typeof collabSection.services)[number];
  idx: number;
  locale: Locale;
}) {
  const [actionOffset, setActionOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    const jitterX = (Math.random() - 0.5) * 6;
    const jitterY = (Math.random() - 0.5) * 5;

    setActionOffset({
      x: normX * 12 + jitterX,
      y: normY * 8 + jitterY,
    });
  };

  const handleLeave = () => {
    setActionOffset({ x: 0, y: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: idx * 0.04 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="rounded-[1.5rem] bg-white p-6 shadow-[0_16px_42px_rgba(0,0,0,0.04)] ring-1 ring-black/4 transition-shadow duration-300 hover:shadow-[0_24px_64px_rgba(0,0,0,0.12)]"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-xl text-white">
        {service.icon}
      </div>
      <h3 className="text-4xl font-black leading-none tracking-tight">
        {pickLocale(locale, service.title)}
      </h3>
      <p className="mt-4 min-h-[56px] leading-7 text-black/65">
        {pickLocale(locale, service.desc)}
      </p>
      <button
        className="mt-7 inline-flex items-center gap-2 text-sm font-bold transition-transform duration-75"
        style={{ transform: `translate3d(${actionOffset.x}px, ${actionOffset.y}px, 0)` }}
      >
        {pickLocale(locale, service.action)} <ArrowRight className="h-4 w-4" />
      </button>
    </motion.article>
  );
}

function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const totalDuration = 5.8;
  const age = heroContent.subtitle.zh.match(/(\d+)/)?.[1] ?? "21";
  const symbol = heroContent.brand.replace(/[^a-zA-Z0-9]/g, "").slice(0, 1).toUpperCase() || "W";
  const fullBrand = heroContent.brand.toUpperCase();

  useEffect(() => {
    const timer = window.setTimeout(onComplete, totalDuration * 1000);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] overflow-hidden bg-[#0b0b0d]"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 1, 0] }}
      transition={{ duration: totalDuration, times: [0, 0.9, 0.965, 1], ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-[#f5f4f6]"
        animate={{ opacity: [0, 0, 1, 1] }}
        transition={{ duration: totalDuration, times: [0, 0.5, 0.7, 1], ease: "easeOut" }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 48%, rgba(0,0,0,0.34) 100%)",
          mixBlendMode: "multiply",
        }}
        animate={{ opacity: [0.56, 0.66, 0.52, 0] }}
        transition={{ duration: totalDuration, times: [0, 0.46, 0.82, 1], ease: "easeInOut" }}
      />

      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.14) 1px, transparent 0), radial-gradient(120% 120% at 15% 10%, rgba(255,255,255,0.6) 0%, transparent 45%)",
          backgroundSize: "28px 28px, auto",
        }}
        animate={{ opacity: [0, 0, 0.85, 1] }}
        transition={{ duration: totalDuration, times: [0, 0.55, 0.77, 1], ease: "easeOut" }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 3px)",
        }}
        animate={{ opacity: [0.22, 0.3, 0.18, 0] }}
        transition={{ duration: totalDuration, times: [0, 0.42, 0.84, 1], ease: "linear" }}
      />

      <motion.div
        className="pointer-events-none absolute left-[7%] top-[12%] h-5 w-5 rounded-full border border-black/15"
        animate={{ opacity: [0, 0, 1, 1], y: [8, 8, 0, 0] }}
        transition={{ duration: totalDuration, times: [0, 0.64, 0.81, 1], ease: "easeOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-[10%] top-[22%] h-px w-24 rotate-[28deg] bg-black/18"
        animate={{ opacity: [0, 0, 1, 1], x: [24, 24, 0, 0] }}
        transition={{ duration: totalDuration, times: [0, 0.62, 0.81, 1], ease: "easeOut" }}
      />

      <motion.div
        className="absolute left-0 top-0 h-1/2 w-full bg-[#0b0b0d]"
        animate={{ y: ["0%", "0%", "0%", "-112%"] }}
        transition={{ duration: totalDuration, times: [0, 0.46, 0.62, 0.88], ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-1/2 w-full bg-[#0b0b0d]"
        animate={{ y: ["0%", "0%", "0%", "112%"] }}
        transition={{ duration: totalDuration, times: [0, 0.46, 0.62, 0.88], ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 z-30 h-[2px] w-0 -translate-x-1/2 -translate-y-1/2 bg-white/90"
        animate={{ width: ["0%", "0%", "68%", "100%", "0%"], opacity: [0, 1, 1, 0.72, 0] }}
        transition={{ duration: totalDuration, times: [0, 0.16, 0.42, 0.62, 0.88], ease: "easeInOut" }}
      />

      <motion.div
        className="absolute inset-0 z-20 flex items-center justify-center"
        animate={{
          opacity: [0, 1, 1, 0, 0],
          scale: [0.84, 1, 1.04, 1.14, 1.14],
          y: ["8%", "0%", "0%", "-8%", "-8%"],
        }}
        transition={{ duration: totalDuration, times: [0, 0.16, 0.44, 0.6, 1], ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="text-[clamp(56px,10vw,152px)] font-black tracking-[-0.045em] text-white">{fullBrand}</h2>
      </motion.div>

      <motion.div
        className="absolute inset-0 z-20 flex items-center justify-center"
        animate={{ opacity: [0, 0, 1, 1, 0], y: ["0%", "0%", "0%", "-2%", "-2%"] }}
        transition={{ duration: totalDuration, times: [0, 0.5, 0.66, 0.84, 0.96], ease: "easeInOut" }}
      >
        <div className="flex items-end gap-2 text-black">
          <span className="pb-6 text-[clamp(36px,5vw,72px)] font-semibold">{symbol}</span>
          <motion.span
            className="text-[clamp(108px,18vw,240px)] font-black leading-none tracking-[-0.06em]"
            animate={{ scale: [0.7, 0.96, 1.08, 1], x: [0, 0, 5, 0] }}
            transition={{ duration: totalDuration, times: [0, 0.6, 0.72, 0.84], ease: [0.34, 1.56, 0.64, 1] }}
          >
            {age}
          </motion.span>
        </div>
      </motion.div>

      <motion.article
        className="absolute left-1/2 top-1/2 z-40 h-[min(68vh,520px)] w-[min(74vw,430px)] -translate-x-1/2 -translate-y-1/2 bg-white p-5 shadow-[0_26px_62px_rgba(0,0,0,0.2)] ring-1 ring-black/10"
        style={{ transformOrigin: "center center" }}
        animate={{
          opacity: [0, 0, 1, 1],
          scaleX: [0.18, 0.18, 1, 1],
          scaleY: [0.04, 0.04, 1, 1],
          y: ["-50%", "-50%", "-50%", "-49.2%"],
        }}
        transition={{ duration: totalDuration, times: [0, 0.64, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="flex h-full flex-col"
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{ duration: totalDuration, times: [0, 0.77, 0.85, 1], ease: "easeInOut" }}
        >
          <div className="mb-6 flex items-start justify-between text-xs text-black/85">
            <span>Backend Portfolio Opening</span>
            <span>1/1</span>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <motion.h3
              className="text-[clamp(38px,7vw,86px)] font-black tracking-[-0.04em] text-black"
              animate={{ clipPath: ["inset(52% 0 48% 0)", "inset(40% 0 40% 0)", "inset(0% 0 0% 0)"] }}
              transition={{ duration: totalDuration, times: [0, 0.8, 0.92], ease: [0.22, 1, 0.36, 1] }}
            >
              WNAPAO
            </motion.h3>
          </div>

          <div className="mt-6 flex items-end justify-between text-sm text-black/85">
            <span>Sichuan, Chengdu</span>
            <span>View Profile</span>
          </div>
        </motion.div>
      </motion.article>
    </motion.div>
  );
}

export default function PortfolioPage() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState("about");
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locale, setLocale] = useState<Locale>("zh");
  const [titleOffsetInBall, setTitleOffsetInBall] = useState({ x: 0, y: 0 });
  const [showIntro, setShowIntro] = useState(true);

  const titleWrapRef = useRef<HTMLDivElement>(null);

  const circleX = useMotionValue(-160);
  const circleY = useMotionValue(180);
  const titleRotateX = useMotionValue(0);
  const titleRotateY = useMotionValue(0);
  const smoothTitleRotateX = useSpring(titleRotateX, { stiffness: 240, damping: 28, mass: 0.5 });
  const smoothTitleRotateY = useSpring(titleRotateY, { stiffness: 240, damping: 28, mass: 0.5 });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowIntro(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!showIntro) return;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [showIntro]);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActive(visible.target.id);
        }
      },
      {
        rootMargin: "-32% 0px -42% 0px",
        threshold: [0.2, 0.5, 0.8],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const nav = useMemo(
    () => navItems.map((item) => ({ ...item, label: pickLocale(locale, item.label) })),
    [locale]
  );

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const ballLeft = mouseX - CIRCLE_RADIUS;
    const ballTop = mouseY - CIRCLE_RADIUS;

    circleX.set(ballLeft);
    circleY.set(ballTop);

    if (!titleWrapRef.current) return;
    const rect = titleWrapRef.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;

    titleRotateX.set(clamp((-deltaY / rect.height) * 22, -10, 10));
    titleRotateY.set(clamp((deltaX / rect.width) * 24, -14, 14));
    setTitleOffsetInBall({
      x: rect.left - ballLeft,
      y: rect.top - ballTop,
    });
  };

  const handleHeroLeave = () => {
    titleRotateX.set(0);
    titleRotateY.set(0);
  };

  const toggleLanguage = () => {
    setLocale((prev) => (prev === "zh" ? "en" : "zh"));
  };

  const languageButton = locale === "zh" ? "EN" : "中";

  return (
    <div className="min-h-screen bg-[#f5f4f6] text-black antialiased">
      {showIntro ? <IntroOverlay onComplete={handleIntroComplete} /> : null}

      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f5f4f6]/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between px-6">
          <button
            onClick={() => scrollToId("about")}
            className="text-[30px] font-black tracking-[0.12em]"
          >
            {heroContent.brand}
          </button>

          <nav className="hidden items-center gap-3 md:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active === item.id ? "bg-black/8" : "hover:bg-black/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-black/65 md:inline">
              {pickLocale(locale, heroContent.location)}
            </span>

            <button
              onClick={toggleLanguage}
              className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-black/15 px-3 text-sm font-bold transition ${
                locale === "en" ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              {languageButton}
            </button>

            <MobileMenu
              open={menuOpen}
              onToggle={() => setMenuOpen((v) => !v)}
              nav={nav.map((item) => ({ id: item.id, label: item.label }))}
              active={active}
              onNavigate={scrollToId}
              location={pickLocale(locale, heroContent.location)}
              languageButton={languageButton}
              onToggleLanguage={toggleLanguage}
            />
          </div>
        </div>
      </header>

      <main>
        <section
          id="about"
          className="relative isolate overflow-hidden md:cursor-none"
          onMouseMove={handleHeroMove}
          onMouseLeave={handleHeroLeave}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.18) 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[10%] top-[66%] h-px w-28 rotate-[-17deg] bg-black/15" />
            <div className="absolute right-[22%] top-[12%] h-5 w-5 rounded-full border border-black/10" />
            <div className="absolute right-[12%] top-[25%] h-px w-20 rotate-[26deg] bg-black/14" />
            <div className="absolute bottom-[8%] left-1/2 h-6 w-6 rounded-full border border-black/10" />
          </div>

          <motion.div
            aria-hidden
            className="pointer-events-none absolute z-20 hidden h-[220px] w-[220px] overflow-hidden rounded-full bg-black md:block"
            style={{ x: circleX, y: circleY }}
          >
            <h1
              className="absolute whitespace-nowrap text-[clamp(46px,9vw,108px)] font-black uppercase leading-[0.95] tracking-[-0.045em] text-white"
              style={{ left: titleOffsetInBall.x, top: titleOffsetInBall.y }}
            >
              {heroContent.revealTitle}
            </h1>
            <span className="absolute left-1/2 top-6 -translate-x-1/2 text-[10px] tracking-[0.45em] text-white/40">
              AGENT
            </span>
            <span className="absolute left-12 top-[54%] h-px w-24 rotate-[-18deg] bg-white/25" />
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
          </motion.div>

          <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] w-full max-w-[1280px] items-center justify-center px-6">
            <div className="text-center">
              <motion.div
                className="inline-block text-center"
                style={{
                  rotateX: smoothTitleRotateX,
                  rotateY: smoothTitleRotateY,
                  transformPerspective: 1200,
                  transformStyle: "preserve-3d",
                }}
              >
                <div ref={titleWrapRef} className="relative">
                  <h1 className="text-[clamp(46px,9vw,108px)] font-black uppercase leading-[0.95] tracking-[-0.045em]">
                    HELLO, I&apos;M <span className="font-light normal-case italic">Wnapao</span>
                  </h1>
                </div>

                <p className="mt-5 text-[clamp(18px,2vw,36px)] font-light text-black/70">
                  {pickLocale(locale, heroContent.subtitle)}
                </p>
              </motion.div>
            </div>

            <p className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-xs tracking-[0.02em] text-black/45">
              {pickLocale(locale, heroContent.hint)}
            </p>
          </div>
        </section>

        <section
          id="skills"
          className="relative border-t border-black/10 py-24"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(0,0,0,0.02) 0, rgba(0,0,0,0.02) 2px, transparent 2px, transparent 15px)",
          }}
        >
          <div className="pointer-events-none absolute right-[10%] top-[34%] h-8 w-8 rounded-full border border-black/20" />
          <div className="mx-auto w-full max-w-[1280px] px-6">
            <SectionTitle title={pickLocale(locale, skillsSection.title)} />

            <div className="mx-auto grid max-w-3xl gap-8">
              {skillsSection.items.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="group [perspective:1400px]"
                >
                  <div className="relative h-[330px] w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    <article className="absolute inset-0 rounded-[2rem] bg-white px-6 py-7 shadow-[0_15px_42px_rgba(0,0,0,0.04)] ring-1 ring-black/4 transition-shadow duration-300 group-hover:shadow-[0_26px_68px_rgba(0,0,0,0.14)] [backface-visibility:hidden]">
                      <div className="mb-4 flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#111] text-sm font-black text-white">
                          {item.code}
                        </div>
                        <div>
                          <h3 className="text-[38px] font-black leading-none tracking-tight">
                            {pickLocale(locale, item.title)}
                          </h3>
                          <p className="mt-2 text-sm text-black/55">{pickLocale(locale, item.subtitle)}</p>
                        </div>
                      </div>

                      <div className="border-t border-black/10 pt-6">
                        <div className="grid gap-6 text-center md:grid-cols-3">
                          {item.metrics.map((metric) => (
                            <div key={`${item.code}-${metric.value}-${metric.label.zh}`}>
                              <AnimatedMetricValue value={metric.value} />
                              <p className="mt-3 text-sm text-black/55">{pickLocale(locale, metric.label)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>

                    <article className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(160deg,#ffffff,#f4f4f5)] px-7 py-7 shadow-[0_15px_42px_rgba(0,0,0,0.04)] ring-1 ring-black/10 transition-shadow duration-300 group-hover:shadow-[0_26px_68px_rgba(0,0,0,0.14)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
                      <div className="flex items-center justify-between border-b border-black/10 pb-4">
                        <h3 className="text-[34px] font-black leading-none tracking-tight">
                          {pickLocale(locale, item.title)}
                        </h3>
                        <span className="rounded-full border border-black/25 px-3 py-1 text-xs font-bold tracking-[0.08em] text-black/70">
                          {item.code}
                        </span>
                      </div>

                      <p className="mt-4 text-xs font-semibold tracking-[0.1em] text-black/45">
                        {locale === "zh" ? "核心技能列表" : "CORE SKILLS"}
                      </p>

                      <ul className="mt-4 space-y-3">
                        {item.coreSkills.map((skill) => (
                          <li key={`${item.code}-${skill.zh}`} className="flex items-start gap-3 text-base text-black/80">
                            <span className="mt-[10px] h-1.5 w-1.5 rounded-full bg-black/70" />
                            <span className="leading-7">{pickLocale(locale, skill)}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-24">
          <div className="mx-auto w-full max-w-[1280px] px-6">
            <SectionTitle title={pickLocale(locale, projectsSection.title)} />

            <div className="mx-auto grid max-w-3xl gap-10">
              {projects.map((project, idx) => (
                <TiltCard key={project.id} maxRotation={15} perspective={760} className="group">
                  <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: idx * 0.05 }}
                    className="relative overflow-hidden rounded-[1.7rem] bg-white px-7 py-8 shadow-[0_18px_52px_rgba(0,0,0,0.05)] ring-1 ring-black/4 transition-shadow duration-300 group-hover:shadow-[0_28px_78px_rgba(0,0,0,0.14)]"
                  >
                    <span className="pointer-events-none absolute right-7 top-5 text-7xl font-black leading-none text-black/6">
                      {project.id}
                    </span>

                    <h3 className="text-[44px] font-black leading-none tracking-tight">
                      {pickLocale(locale, project.title)}
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={`${project.id}-${tag}`}
                          className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 text-lg leading-9 text-black/70">
                      {pickLocale(locale, project.desc)}
                    </p>

                    <div className="mt-8 flex items-center justify-between border-t border-black/8 pt-5 text-sm text-black/50">
                      <span>{project.year}</span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 font-semibold text-black/70"
                      >
                        {pickLocale(locale, uiText.details)} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        <section id="collab" className="pt-24">
          <div className="mx-auto w-full max-w-[1280px] px-6">
            <div className="mb-12 grid items-start gap-8 md:grid-cols-[1fr_1fr] md:gap-12">
              <SectionTitle title={pickLocale(locale, collabSection.title)} className="mb-0" />
              <p className="pt-4 text-right text-base leading-8 text-black/70 md:pt-8">
                {pickLocale(locale, collabSection.subtitle)}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {collabSection.services.map((service, idx) => (
                <CollabServiceCard key={service.title.zh} service={service} idx={idx} locale={locale} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative pb-24 pt-14">
          <div className="pointer-events-none absolute left-[14%] top-[42%] h-0 w-0 border-b-[70px] border-l-[40px] border-r-[40px] border-b-black/8 border-l-transparent border-r-transparent" />
          <div className="pointer-events-none absolute left-[24%] top-[58%] h-40 w-40 rounded-full border border-black/10" />
          <div className="pointer-events-none absolute right-[14%] top-[24%] h-56 w-56 rounded-full border border-black/10" />
          <div className="pointer-events-none absolute right-[12%] top-[56%] h-40 w-40 border border-black/10" />

          <div className="relative mx-auto w-full max-w-[1280px] px-6">
            <div className="mx-auto max-w-3xl">
              <SectionTitle title={pickLocale(locale, contactSection.title)} />

              <p className="text-4xl leading-8 text-black/75">{pickLocale(locale, contactSection.intro)}</p>

              <ul className="mt-8 space-y-5 text-[26px] text-black/85">
                {contactSection.bullets.map((line) => (
                  <li key={line.zh} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-black" />
                    <span>{pickLocale(locale, line)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                {contactSection.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/5 px-4 py-2 text-sm font-medium text-black/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.form
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  window.setTimeout(() => setSent(false), 2200);
                }}
                className="relative mt-8 overflow-hidden rounded-[1.6rem] bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.05)] ring-1 ring-black/4 transition-shadow duration-300 hover:shadow-[0_26px_72px_rgba(0,0,0,0.13)] md:p-8"
              >
                <div className="pointer-events-none absolute right-[-10%] top-[20%] h-44 w-44 border border-black/10" />

                <h3 className="text-[32px] font-black">{pickLocale(locale, contactSection.form.title)}</h3>

                <div className="mt-6 grid gap-5">
                  <input
                    className="w-full border-0 border-b border-black/30 bg-transparent px-0 py-4 text-lg outline-none placeholder:text-black/38"
                    placeholder={pickLocale(locale, contactSection.form.namePlaceholder)}
                  />
                  <input
                    className="w-full border-0 border-b border-black/30 bg-transparent px-0 py-4 text-lg outline-none placeholder:text-black/38"
                    placeholder={pickLocale(locale, contactSection.form.emailPlaceholder)}
                  />
                  <textarea
                    rows={3}
                    className="w-full resize-none border-0 border-b border-black/30 bg-transparent px-0 py-4 text-lg outline-none placeholder:text-black/38"
                    placeholder={pickLocale(locale, contactSection.form.messagePlaceholder)}
                  />
                </div>

                <button className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#15131a,#0c0c10,#15131a)] px-8 text-sm font-semibold text-white shadow-lg shadow-black/10">
                  {sent ? (
                    <>
                      {pickLocale(locale, contactSection.form.sent)}
                      <Sparkles className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      {pickLocale(locale, contactSection.form.send)}
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </motion.form>

              <div className="mt-10">
                <h3 className="text-[40px] font-black leading-none tracking-tight">
                  {pickLocale(locale, contactSection.methodsTitle)}
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {contactSection.methods.map((method) => {
                    const cardClass =
                      "rounded-[1.3rem] bg-white px-6 py-5 text-left shadow-[0_14px_34px_rgba(0,0,0,0.05)] ring-1 ring-black/4 transition-shadow duration-300 hover:shadow-[0_22px_60px_rgba(0,0,0,0.12)]";

                    const content = (
                      <>
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-lg text-white">
                          {method.icon}
                        </div>
                        <h4 className="text-[26px] font-black leading-none">{pickLocale(locale, method.title)}</h4>
                        <p className="mt-3 text-lg text-black/85">{method.value}</p>
                        <p className="mt-2 text-sm text-black/45">{pickLocale(locale, method.hint)}</p>
                      </>
                    );

                    if (method.href) {
                      const isExternal = method.href.startsWith("http");
                      return (
                        <Link
                          key={method.value}
                          href={method.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noreferrer" : undefined}
                          className={cardClass}
                        >
                          {content}
                        </Link>
                      );
                    }

                    return (
                      <button
                        key={method.value}
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(method.value).catch(() => undefined);
                          }
                        }}
                        className={cardClass}
                      >
                        {content}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
