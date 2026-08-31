/**
 * Borderless Founders — Landing Page Application
 * ================================================
 * B2B Business Formation Consultancy & Digital Services
 * Fully bilingual (EN/AR), RTL-safe, mobile-first, Stripe-compliant.
 */

import { useEffect, useState, useCallback, useRef } from "react";
import { content, WHATSAPP_URL, EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from "./content";
import type { Language } from "./content";
import { LogoBadge, HeroLogo } from "./components/Logo";
import { Modal } from "./components/Modal";
import { IntakeForm } from "./components/IntakeForm";
import {
  WhatsAppIcon, MailIcon, FacebookIcon, InstagramIcon, CheckIcon,
  ArrowRightIcon, StarIcon, BuildingIcon, TaxIcon, GlobeIcon,
  WebIcon, ShieldIcon, RocketIcon, PaymentIcon, RemoteIcon,
  FastIcon, OfficialIcon, SupportIcon,
} from "./components/Icons";

/* ── Icon Mappers ── */
function ServiceIcon({ icon, className }: { icon: string; className?: string }) {
  const c = className ?? "w-7 h-7";
  const map: Record<string, React.ReactNode> = {
    building: <BuildingIcon className={c} />, tax: <TaxIcon className={c} />,
    globe: <GlobeIcon className={c} />, web: <WebIcon className={c} />,
    shield: <ShieldIcon className={c} />, rocket: <RocketIcon className={c} />,
    payment: <PaymentIcon className={c} />,
  };
  return <>{map[icon] ?? <GlobeIcon className={c} />}</>;
}

function BadgeIcon({ icon, className }: { icon: string; className?: string }) {
  const c = className ?? "w-6 h-6";
  const map: Record<string, React.ReactNode> = {
    remote: <RemoteIcon className={c} />, fast: <FastIcon className={c} />,
    official: <OfficialIcon className={c} />, support: <SupportIcon className={c} />,
  };
  return <>{map[icon] ?? <GlobeIcon className={c} />}</>;
}

/* ── Scroll Reveal ── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useFadeUp();
  return <div ref={ref} className={`fade-up ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}

/* ═══════════════════════════════════════════
   MAIN APPLICATION
═══════════════════════════════════════════ */
export default function App() {
  const [lang, setLang] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [modal, setModal] = useState<string | null>(null);
  const t = content[lang];
  const isRtl = lang === "ar";

  useEffect(() => { document.documentElement.dir = isRtl ? "rtl" : "ltr"; document.documentElement.lang = lang; }, [isRtl, lang]);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 20); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);
  const toggleLang = useCallback(() => { setLang((p) => (p === "en" ? "ar" : "en")); setMenuOpen(false); }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const Arrow = <ArrowRightIcon className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`} />;

  return (
    <div className="min-h-screen bg-obsidian text-body" dir={isRtl ? "rtl" : "ltr"}>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          STICKY NAVIGATION BAR
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-gold-border bg-obsidian/90 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl" : "bg-transparent"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary">
          {/* Brand — Logo Container + Name */}
          <a href="#top" className="group flex min-w-0 items-center gap-2.5" onClick={closeMenu} aria-label="Borderless Founders — Home">
            {/* Logo container — replace LogoBadge with <img src="/assets/logo.png" /> when ready */}
            <LogoBadge size={40} />
            <span className="min-w-0">
              <span className="block truncate text-xs font-black tracking-[0.18em] text-white sm:text-sm">BORDERLESS FOUNDERS</span>
              <span className="block truncate text-[9px] font-semibold tracking-[0.1em] text-gold sm:text-[10px]">BUILD YOUR BUSINESS. GO GLOBAL.</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-5 xl:flex">
            {t.nav.map(([label, href]) => (
              <a key={href} href={href} className="relative text-sm font-medium text-slate-300 transition hover:text-white after:absolute after:bottom-[-4px] after:start-0 after:h-[1.5px] after:w-0 after:bg-gradient-to-r after:from-gold after:to-amber after:transition-all hover:after:w-full">{label}</a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" onClick={toggleLang} className="relative inline-flex h-9 w-[72px] items-center rounded-full border border-gold-border bg-surface/60 p-0.5 text-xs font-bold transition hover:border-gold-border-strong" aria-label={isRtl ? "Switch to English" : "التبديل إلى العربية"}>
              <span className="lang-pill" data-active={lang} />
              <span className={`relative z-10 grid flex-1 place-items-center transition-colors ${isRtl ? "text-obsidian font-extrabold" : "text-slate-400"}`}>AR</span>
              <span className={`relative z-10 grid flex-1 place-items-center transition-colors ${!isRtl ? "text-obsidian font-extrabold" : "text-slate-400"}`}>EN</span>
            </button>
            <a href="#intake" className="gold-btn hidden rounded-full px-5 py-2.5 text-sm tracking-wide md:inline-flex">{t.cta}</a>
            <button type="button" className="rounded-full border border-gold-border px-3.5 py-2 text-sm font-bold text-white transition hover:border-gold-border-strong xl:hidden" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>
              {menuOpen ? t.closeMenu : t.mobileMenu}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-gold-border bg-obsidian/95 px-4 py-6 backdrop-blur-xl xl:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {t.nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="text-base font-medium text-slate-300 transition hover:text-gold">{label}</a>)}
              <a href="#intake" onClick={closeMenu} className="gold-btn mt-2 rounded-full px-5 py-3 text-center text-sm">{t.cta}</a>
            </div>
          </div>
        )}
      </header>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HERO SECTION — Enhanced Brand Presence
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(212,175,55,0.1),transparent_50%),radial-gradient(ellipse_at_80%_80%,rgba(212,175,55,0.06),transparent_50%)]" />
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="hero-glow absolute top-[10%] start-[5%] h-72 w-72 bg-gold/[0.04] sm:h-[400px] sm:w-[400px]" />
        <div className="hero-glow absolute bottom-[10%] end-[5%] h-64 w-64 bg-amber/[0.03] sm:h-[350px] sm:w-[350px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="text-center">
            {/* Hero Logo Emblem */}
            <FadeUp><HeroLogo /></FadeUp>

            {/* Brand Name — Large & Prominent */}
            <FadeUp delay={80}>
              <h1 className="mx-auto text-3xl font-black tracking-[0.08em] text-white sm:text-4xl md:text-5xl lg:text-6xl">
                BORDERLESS FOUNDERS
              </h1>
            </FadeUp>

            {/* Dual Slogans */}
            <FadeUp delay={160}>
              <div className="mt-3 space-y-1 sm:mt-4">
                <p className="text-sm font-extrabold uppercase tracking-[0.35em] gold-text sm:text-base md:text-lg">
                  BUILD YOUR BUSINESS. GO GLOBAL.
                </p>
                <p className="text-xs font-semibold tracking-[0.2em] text-slate-400 sm:text-sm">
                  {t.slogan}
                </p>
              </div>
            </FadeUp>

            {/* Headline */}
            <FadeUp delay={280}>
              <h2 className="mx-auto mt-8 max-w-4xl text-xl font-black leading-tight text-white sm:mt-10 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                {t.heroHeadline}
              </h2>
            </FadeUp>

            {/* Description */}
            <FadeUp delay={380}>
              <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                {t.heroDesc}
              </p>
            </FadeUp>

            {/* CTA Buttons */}
            <FadeUp delay={480}>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
                <a href="#intake" className="gold-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm tracking-wide sm:w-auto sm:px-8 sm:py-4 sm:text-base">
                  {t.heroPrimary} {Arrow}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-border bg-surface/40 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:border-gold-border-strong hover:bg-surface/60 sm:w-auto sm:px-8 sm:py-4 sm:text-base">
                  <WhatsAppIcon className="h-5 w-5 text-green-400" />
                  {t.heroSecondary}
                </a>
              </div>
            </FadeUp>

            {/* Trust Badges */}
            <FadeUp delay={600}>
              <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4">
                {t.trustBadges.map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center gap-2 rounded-xl border border-gold-border/50 bg-surface/30 px-3 py-4 backdrop-blur-sm sm:rounded-2xl sm:px-4 sm:py-5">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-gold/10 text-gold sm:h-10 sm:w-10">
                      <BadgeIcon icon={badge.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="text-center text-[11px] font-bold leading-tight text-slate-300 sm:text-xs">{badge.label}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian to-transparent sm:h-32" />
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          WHY US LLC — Educational Authority Section
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative border-t border-gold-border/50 bg-midnight py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.06),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.eduKicker}</p>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.eduTitle}</h2>
              <p className="mt-5 text-sm text-slate-400 sm:text-base lg:text-lg">{t.eduDesc}</p>
            </div>
          </FadeUp>

          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5">
            {t.eduCards.map((card, i) => (
              <FadeUp key={card.title} delay={i * 100}>
                <div className="gold-border-card group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_50px_rgba(212,175,55,0.1)] sm:p-7">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold-border bg-gold/[0.08]">
                    <ServiceIcon icon={card.icon} className="h-6 w-6 text-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-white transition group-hover:text-gold-light sm:text-xl">{card.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{card.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          WHY CHOOSE BORDERLESS FOUNDERS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative border-t border-gold-border/50 py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(212,175,55,0.04),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <FadeUp>
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.whyKicker}</p>
                <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.whyTitle}</h2>
                <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base lg:text-lg">{t.whyDesc}</p>
              </div>
            </FadeUp>
            <FadeUp delay={150}>
              <ul className="space-y-3">
                {t.whyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl border border-gold-border/40 bg-surface/30 p-3.5 backdrop-blur-sm sm:gap-4 sm:p-4">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold sm:h-6 sm:w-6">
                      <CheckIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-200">{point}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SERVICES GRID
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="services" className="relative border-t border-gold-border/50 py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.05),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.servicesKicker}</p>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.servicesTitle}</h2>
              <p className="mt-5 text-sm text-slate-400 sm:text-base lg:text-lg">{t.servicesDesc}</p>
            </div>
          </FadeUp>
          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {t.services.map((service, i) => (
              <FadeUp key={service.title} delay={i * 80}>
                <div className="gold-border-card group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)] sm:p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-border bg-gold/[0.06] sm:mb-5 sm:h-12 sm:w-12">
                    <ServiceIcon icon={service.icon} className="h-5 w-5 text-gold sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="text-base font-bold text-white transition group-hover:text-gold-light sm:text-lg lg:text-xl">{service.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">{service.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          PRICING PACKAGES
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="packages" className="relative overflow-hidden border-t border-gold-border/50 bg-midnight py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(212,175,55,0.07),transparent_55%)]" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.packagesKicker}</p>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.packagesTitle}</h2>
              <p className="mt-5 text-sm text-slate-400 sm:text-base lg:text-lg">{t.packagesDesc}</p>
            </div>
          </FadeUp>

          {/* Installment Payment Badge */}
          <FadeUp delay={80}>
            <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-gold/30 bg-gold/[0.06] px-5 py-4 backdrop-blur-sm sm:mt-10">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10">
                <svg className="h-5 w-5 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="1" y="4" width="22" height="16" rx="3" />
                  <path d="M1 10h22" />
                  <path d="M6 16h4" />
                  <path d="M14 16h4" />
                </svg>
              </div>
              <p className="text-xs font-semibold leading-relaxed text-slate-200 sm:text-sm">
                {t.installmentNote}
              </p>
            </div>
          </FadeUp>

          <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-3 lg:gap-6">
            {t.packages.map((pkg, i) => {
              const featured = "featured" in pkg && pkg.featured;
              return (
                <FadeUp key={pkg.name} delay={i * 120}>
                  <article className={`relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-7 ${featured ? "featured-card shadow-[0_0_60px_rgba(212,175,55,0.12)]" : "gold-border-card"}`}>
                    {featured && (
                      <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1">
                        <StarIcon className="h-3 w-3 text-gold" />
                        <span className="text-xs font-extrabold uppercase tracking-[0.15em] gold-text">{t.popular}</span>
                      </div>
                    )}
                    <h3 className="text-xl font-black text-white sm:text-2xl">{pkg.name}</h3>
                    <div className="mt-3 flex items-baseline gap-1 sm:mt-4">
                      <span className="text-4xl font-black gold-text sm:text-5xl">{pkg.price}</span>
                    </div>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-gold/70 sm:text-xs">{pkg.priceNote}</p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:mt-5">{pkg.desc}</p>
                    <ul className="mt-5 flex-1 space-y-2.5 sm:mt-7 sm:space-y-3">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 sm:gap-3">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold"><CheckIcon className="h-3 w-3" /></span>
                          <span className="text-sm text-slate-300">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#intake" className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold tracking-wide transition sm:mt-8 sm:py-3.5 ${featured ? "gold-btn" : "border border-gold-border bg-gold/[0.05] text-white hover:border-gold-border-strong hover:bg-gold/10"}`}>
                      {t.packageCta} {Arrow}
                    </a>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CLIENT INTAKE / ONBOARDING FORM
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="intake" className="relative border-t border-gold-border/50 py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,175,55,0.06),transparent_55%)]" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.formKicker}</p>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">{t.formTitle}</h2>
              <p className="mt-4 text-sm text-slate-400 sm:text-base">{t.formDesc}</p>
            </div>
          </FadeUp>

          <FadeUp delay={150}>
            <div className="mt-10 rounded-2xl border border-gold-border/40 bg-surface/40 p-5 backdrop-blur-xl sm:mt-12 sm:rounded-3xl sm:p-8">
              <IntakeForm lang={lang} isRtl={isRtl} />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HOW IT WORKS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="process" className="relative border-t border-gold-border/50 bg-midnight py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.processKicker}</p>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.processTitle}</h2>
              <p className="mt-5 text-sm text-slate-400 sm:text-base lg:text-lg">{t.processDesc}</p>
            </div>
          </FadeUp>
          <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-8">
            {t.process.map((item, i) => (
              <FadeUp key={item.step} delay={i * 120}>
                <div className="gold-border-card group relative flex h-full flex-col rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)] sm:p-8">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/30 bg-gold/[0.06] sm:mb-6 sm:h-16 sm:w-16">
                    <span className="text-xl font-black gold-text sm:text-2xl">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-black text-white transition group-hover:text-gold-light sm:text-xl lg:text-2xl">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400 sm:mt-4">{item.desc}</p>
                  {i < 2 && <div className="absolute end-0 top-1/2 hidden h-px w-8 -translate-y-1/2 translate-x-full bg-gradient-to-r from-gold/40 to-transparent lg:block" />}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FAQ
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="faq" className="relative border-t border-gold-border/50 py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(212,175,55,0.04),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <FadeUp>
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.faqKicker}</p>
                <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.faqTitle}</h2>
                <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">{t.contactDesc}</p>
                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="gold-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm tracking-wide sm:px-6 sm:py-3">
                    <WhatsAppIcon className="h-4 w-4" /> {t.contactWhatsApp}
                  </a>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=borderlessfounders@gmail.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-border bg-gold/[0.05] px-5 py-2.5 text-sm font-bold text-white transition hover:border-gold-border-strong hover:bg-gold/10 sm:px-6 sm:py-3">
                    <MailIcon className="h-4 w-4" /> {t.contactEmail}
                  </a>
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={100}>
              <div className="space-y-3">
                {t.faqs.map((faq, i) => (
                  <details key={i} open={i === 0} className="gold-border-card group rounded-xl p-4 transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,175,55,0.06)] sm:rounded-2xl sm:p-5">
                    <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-bold text-white sm:gap-4 sm:text-base">
                      <span className="flex-1">{faq.q}</span>
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold-border text-gold transition-transform group-open:rotate-45 sm:h-7 sm:w-7">
                        <span className="text-base leading-none sm:text-lg">+</span>
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:mt-4">{faq.a}</p>
                  </details>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CONTACT
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="contact" className="relative border-t border-gold-border/50 bg-midnight py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,175,55,0.05),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] gold-text">{t.contactKicker}</p>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl">{t.contactTitle}</h2>
              <p className="mt-5 text-sm text-slate-400 sm:text-base lg:text-lg">{t.contactDesc}</p>
            </div>
          </FadeUp>
          <FadeUp delay={150}>
            <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="gold-border-card group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)] sm:gap-5 sm:p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-green-400/20 bg-green-400/10 sm:h-14 sm:w-14"><WhatsAppIcon className="h-6 w-6 text-green-400 sm:h-7 sm:w-7" /></div>
                <div className="min-w-0"><p className="text-sm font-bold text-white sm:text-base">{t.contactWhatsApp}</p><p className="mt-0.5 truncate text-sm text-slate-400">+213 669 713 675</p></div>
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=borderlessfounders@gmail.com" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[rgba(212,175,55,0.15)] bg-[linear-gradient(145deg,#0F141C,#0A0D14)] p-5 transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)] sm:gap-5 sm:p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold-border bg-gold/[0.06] sm:h-14 sm:w-14"><MailIcon className="h-6 w-6 text-gold sm:h-7 sm:w-7" /></div>
                <div className="min-w-0"><p className="text-sm font-bold text-white sm:text-base">{t.contactEmail}</p><p className="mt-0.5 truncate text-sm text-slate-400">{EMAIL}</p></div>
              </a>
            </div>
          </FadeUp>
          <FadeUp delay={250}>
            <div className="mt-10 text-center sm:mt-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-sm">{t.followUs}</p>
              <div className="mt-4 flex items-center justify-center gap-3 sm:mt-5 sm:gap-4">
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-gold-border bg-surface/60 text-slate-400 transition hover:border-gold-border-strong hover:text-gold sm:h-12 sm:w-12"><FacebookIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-gold-border bg-surface/60 text-slate-400 transition hover:border-gold-border-strong hover:text-gold sm:h-12 sm:w-12"><InstagramIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-gold-border bg-surface/60 text-slate-400 transition hover:border-gold-border-strong hover:text-green-400 sm:h-12 sm:w-12"><WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=borderlessfounders@gmail.com" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-gold-border bg-surface/60 text-slate-400 transition hover:border-gold-border-strong hover:text-gold sm:h-12 sm:w-12"><MailIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FOOTER
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <footer className="border-t border-gold-border/50 bg-obsidian">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <LogoBadge size={34} />
                <div>
                  <p className="text-sm font-extrabold tracking-[0.12em] text-white">BORDERLESS FOUNDERS</p>
                  <p className="text-[9px] font-semibold tracking-[0.1em] text-gold">BUILD YOUR BUSINESS. GO GLOBAL.</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">{t.footerTagline}</p>
              <div className="mt-4 flex items-center gap-3">
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-gold" aria-label="Facebook"><FacebookIcon className="h-4 w-4" /></a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-gold" aria-label="Instagram"><InstagramIcon className="h-4 w-4" /></a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-green-400" aria-label="WhatsApp"><WhatsAppIcon className="h-4 w-4" /></a>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">{t.footerQuickLinks}</h4>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                {t.nav.map(([label, href]) => <li key={href}><a href={href} className="text-sm text-slate-500 transition hover:text-gold">{label}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">{t.footerLegal}</h4>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                {(["terms","privacy","refund","delivery","legalContact"] as const).map((key) => (
                  <li key={key}><button type="button" onClick={() => setModal(key)} className="text-start text-sm text-slate-500 transition hover:text-gold">{t[key]}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">{t.contactKicker}</h4>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                <li><a href="https://mail.google.com/mail/?view=cm&fs=1&to=borderlessfounders@gmail.com" target="_blank" rel="noreferrer" className="text-sm text-slate-500 transition hover:text-gold">{EMAIL}</a></li>
                <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-sm text-slate-500 transition hover:text-gold">+213 669 713 675</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 rounded-xl border border-gold-border/20 bg-surface/20 p-4 sm:mt-10 sm:p-5">
            <p className="text-[11px] leading-relaxed text-slate-600 sm:text-xs">{t.footerDisclaimer}</p>
          </div>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-gold-border/30 pt-6 sm:mt-8 sm:flex-row sm:pt-8">
            <p className="text-[11px] text-slate-600 sm:text-xs">© {new Date().getFullYear()} Borderless Founders. {t.rights}</p>
            <p className="text-[11px] font-semibold gold-text sm:text-xs">{t.slogan}</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`wa-pulse fixed bottom-5 z-40 grid h-[52px] w-[52px] place-items-center rounded-full bg-green-500 text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-transform hover:scale-110 sm:bottom-6 sm:h-14 sm:w-14 ${isRtl ? "start-4 sm:start-6" : "end-4 sm:end-6"}`} aria-label="Contact us on WhatsApp">
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>

      {/* Legal Modals */}
      {(["terms","privacy","refund","delivery","legalContact"] as const).map((key) => {
        const titleKey = (key === "legalContact" ? "legalContactTitle" : `${key}Title`) as keyof typeof t;
        const contentKey = (key === "legalContact" ? "legalContactContent" : `${key}Content`) as keyof typeof t;
        return (
          <Modal key={key} isOpen={modal === key} onClose={() => setModal(null)} title={String(t[titleKey])}>
            <div className="whitespace-pre-line text-sm leading-relaxed text-slate-400">{String(t[contentKey])}</div>
          </Modal>
        );
      })}
    </div>
  );
}
