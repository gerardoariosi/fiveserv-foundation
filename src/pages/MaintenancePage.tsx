import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Droplets, Zap, Wind, Hammer, Wrench, Paintbrush, Siren, CalendarCheck, KeyRound, CheckCircle2, Phone, FileText, ShieldCheck, Camera, Clock, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/lib/Seo";
import SchemaOrg from "@/lib/SchemaOrg";
import { SITE, CITIES } from "@/lib/site-config";
import { MAINTENANCE_FAQS } from "@/lib/service-faqs";
import { FS_PATTERN_DARK, FS_PATTERN_LIGHT } from "@/lib/fs-pattern";
import { useReveal } from "@/hooks/use-fiveserv";
import AIOverviewBlock from "@/components/fiveserv/AIOverviewBlock";
import FaqAccordion from "@/components/fiveserv/FaqAccordion";

const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
};

const KEYWORDS = [
  "property maintenance Orlando", "property maintenance company Orlando FL", "property maintenance services near me Orlando",
  "rental property maintenance Orlando", "multifamily maintenance Orlando", "apartment maintenance contractor Orlando",
  "24/7 property maintenance Central Florida", "emergency property repair Orlando", "landlord maintenance services Orlando",
  "HOA maintenance Orlando", "commercial property maintenance Orlando", "make-ready maintenance Orlando",
  "unit turnover repairs Orlando", "preventive maintenance plan Orlando", "outsourced maintenance for property managers Florida",
  "plumbing electrical HVAC repairs Orlando", "Kissimmee property maintenance", "Winter Park property maintenance",
  "Lake Nona property maintenance", "property maintenance cost Orlando 2026",
];

const SCOPE = [
  { icon: Siren, title: "Emergency Repairs", href: "/emergency-repair-orlando", link: "Emergency repair details", window: "24/7 · under 2h target in Orlando metro core",
    items: ["Burst pipes and active leaks", "No-AC calls in Florida heat", "Electrical hazards and outages", "Temporary make-safe and photos"] },
  { icon: CalendarCheck, title: "Preventive / Scheduled Maintenance", href: "/property-maintenance-rental-orlando", link: "Rental maintenance for landlords", window: "Scheduled on an agreed calendar",
    items: ["AC filter and system checks", "Plumbing and water heater inspections", "Smoke detector and caulking checks", "Written checklist and photo report"] },
  { icon: KeyRound, title: "Make-Ready / Unit Turnover", href: "/make-ready", link: "See make-ready service", window: "Sequenced to your move-in date",
    items: ["Repairs before paint", "Paint, drywall and touch-ups", "Flooring and final cleaning", "Inspection-ready handoff"] },
  { icon: Droplets, title: "Plumbing", href: "/plumbing", link: "Plumbing services", window: "Same-day or next-day for routine work orders",
    items: ["Leaks, drains and clogs", "Toilets, faucets and fixtures", "Water heaters", "Licensed plumbers for regulated work"] },
  { icon: Zap, title: "Electrical", href: "/electrical", link: "Electrical services", window: "Same-day or next-day for routine work orders",
    items: ["Outlets, switches and breakers", "Lighting and fixtures", "Panel troubleshooting", "Licensed electricians"] },
  { icon: Wind, title: "HVAC / AC", href: "/ac-maintenance", link: "AC maintenance", window: "Priority dispatch for no-cool calls",
    items: ["AC diagnostics and repair", "Preventive tune-ups", "Drain line and filter service", "Replacement quotes when needed"] },
  { icon: Paintbrush, title: "Drywall & Painting", href: "/drywall", link: "Drywall repair", secondary: { href: "/painting", label: "Painting" }, window: "Scheduled with turns and repairs",
    items: ["Holes and water-damage patches", "Texture matching", "Interior painting and touch-ups", "Paint-ready finishing"] },
  { icon: Wrench, title: "General Handyman", href: "/best-property-maintenance-orlando", link: "Compare Orlando maintenance options", window: "Batched work orders on a set schedule",
    items: ["Doors, locks and hardware", "Blinds, shelving and fixtures", "Minor carpentry", "Small punch-list items"] },
];

const PRICE_FACTORS = [
  "Trade(s) involved and whether licensed work is required",
  "Parts, materials and equipment",
  "Access, property type and number of units",
  "Urgency — after-hours, weekend or emergency dispatch",
  "Severity and hidden damage found on inspection",
  "One-time work order vs. ongoing or preventive plan",
];

const WHY_POINTS = [
  { icon: FileText, title: "One team, one invoice", desc: "Every trade on one itemized invoice — no reconciling bills from several vendors." },
  { icon: ShieldCheck, title: "Licensed & insured", desc: "Licensed trades for regulated work; insurance certificates available on request." },
  { icon: Camera, title: "Photo documentation", desc: "Before-and-after photos on completed work orders for owners and records." },
  { icon: Clock, title: "Same-day response", desc: "24/7 emergency line and same-day or next-day scheduling for routine requests." },
  { icon: MapPin, title: "18 Central Florida cities", desc: "Orlando, Kissimmee, Winter Park, Lake Nona area and beyond." },
  { icon: Building2, title: "Built for property managers", desc: "Work-order reporting and one point of contact for landlords, HOAs and multifamily." },
];

const PLACEHOLDERS = [
  "Photo placeholder: Technician repairing a leaking supply line under a kitchen sink in an Orlando apartment.",
  "Photo placeholder: AC service on a rooftop or ground condenser at a Kissimmee rental home.",
  "Photo placeholder: Drywall patch after water damage in a Winter Park condo, paint-ready.",
  "Photo placeholder: Electrical panel troubleshooting at a Central Florida multifamily building.",
  "Photo placeholder: Make-ready unit turn in Lake Nona — fresh paint and clean floors before inspection.",
  "Photo placeholder: FiveServ van on site for a 24/7 emergency call in the Orlando metro.",
];

const ImagePlaceholder = ({ label }: { label: string }) => (
  <figure className="flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-md border-[3px] border-brand-gold bg-surface-soft p-6 text-center" style={FS_PATTERN_LIGHT}>
    <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-gold font-display text-xl font-bold text-brand-black">FS</div>
    <figcaption className="text-sm leading-relaxed text-brand-gray">{label}</figcaption>
  </figure>
);

const heading = "font-display font-bold text-3xl sm:text-4xl leading-tight text-brand-black";
const QuoteButton = ({ dark = false }: { dark?: boolean }) => (
  <Button asChild size="lg" className={`h-auto min-h-12 max-w-full whitespace-normal py-3 text-center font-bold ${dark ? "bg-brand-black text-brand-white hover:bg-brand-gray" : "bg-brand-gold text-brand-black hover:bg-brand-gold-hover"}`}>
    <Link to="/contact">Request a Quote</Link>
  </Button>
);

const MaintenancePage = () => {
  const path = "/maintenance";
  const aiAnswer = "FiveServ Property Solutions provides 24/7 property maintenance and repairs in Orlando FL and 18 Central Florida cities for property managers, landlords, HOAs and homeowners. Plumbing, electrical, HVAC, drywall, painting, make-ready and handyman work are handled by one team, with an under-2-hour emergency response target in the Orlando metro and one invoice across every trade. Pricing is quote-based — request a free quote.";

  return (
    <div className="maintenance-page">
      <Seo
        title="Property Maintenance Orlando FL 2026 | 24/7 Repairs for Rentals & Multifamily | FiveServ"
        description="24/7 property maintenance in Orlando & Central Florida. One call, one team, one invoice for rentals, HOAs and multifamily. Get a free quote."
        path={path} keywords={KEYWORDS}
      />
      <SchemaOrg
        organization
        breadcrumbs={[
          { name: "Home", url: SITE.url },
          { name: "Services", url: `${SITE.url}/services` },
          { name: "Property Maintenance", url: `${SITE.url}${path}` },
        ]}
      />
      <AIOverviewBlock hidden answer={aiAnswer} />

      <section className="relative w-full bg-brand-black text-brand-white" style={FS_PATTERN_DARK}>
        <div className="container py-20 lg:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold text-brand-gold">Orlando FL · 2026 · Licensed & Insured</p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Property Maintenance Orlando FL (2026) — 24/7 Repairs for Rentals & Multifamily.</h1>
            <p className="mt-5 max-w-2xl text-lg text-brand-white/80">Plumbing, electrical, HVAC, drywall and turns. We answer the phone, we show up, we finish. One call replaces your whole vendor list.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteButton />
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal border-brand-white/40 bg-transparent py-3 text-brand-white hover:bg-brand-white/10 hover:text-brand-white"><a href={`tel:${SITE.phone}`}><Phone />Call {SITE.phone}</a></Button>
            </div>
          </Reveal>
          <Reveal className="mt-10 max-w-3xl">
            <div className="grid gap-5 rounded-md border-2 border-brand-gold bg-brand-black/80 p-6 text-center shadow-gold sm:grid-cols-3" style={FS_PATTERN_DARK}>
              {[{ title: "24/7", detail: "Emergency line" }, { title: "Under 2h", detail: "Emergency target, Orlando metro" }, { title: "One invoice", detail: "Every trade, 18 cities" }].map((stat, index) => <div key={stat.title} className={index > 0 ? "sm:border-l sm:border-brand-gold/60 sm:pl-5" : ""}><p className="font-display text-xl font-bold text-brand-gold">{stat.title}</p><p className="mt-1 text-xs text-brand-white/75">{stat.detail}</p></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card"><div className="container py-12"><p className="max-w-4xl text-base leading-relaxed text-brand-gray sm:text-lg">{aiAnswer}</p></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}>
        <div className="container py-16 lg:py-20"><Reveal className="mx-auto max-w-4xl border-l-4 border-brand-gold pl-6 sm:pl-8">
          <p className="text-sm font-bold text-brand-black">Quick Answer</p>
          <h2 className={`mt-3 ${heading}`}>Who handles property maintenance in Orlando?</h2>
          <p className="mt-5 leading-relaxed text-brand-gray">FiveServ Property Solutions is a licensed and insured maintenance team serving Orlando and 18 Central Florida cities. Property managers, landlords, HOAs and homeowners call one number for emergency repairs, scheduled maintenance, unit turns and every trade in between — with 24/7 dispatch and one consolidated invoice.</p>
          <ul className="mt-6 grid gap-3 text-brand-gray sm:grid-cols-2">{["24/7 emergency line with a real person", "Under-2-hour emergency target in Orlando metro core", "Plumbing, electrical, HVAC, drywall, painting", "Make-ready and preventive maintenance plans", "Photo documentation on completed work"].map((f) => <li key={f} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-black" />{f}</li>)}</ul>
          <div className="mt-7"><QuoteButton /></div>
        </Reveal></div>
      </section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Property Maintenance Scope — What We Handle</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-brand-gray-muted">Service categories, what's included and typical response windows. Exact scope is confirmed per work order.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{SCOPE.map((s) => <article key={s.title} className="br-card flex flex-col rounded-md border-t-[3px] border-brand-gold bg-surface-warm p-6" style={FS_PATTERN_LIGHT}>
          <s.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{s.title}</h3>
          <p className="mt-2 text-xs font-bold text-brand-gray">{s.window}</p>
          <ul className="mt-4 flex-1 space-y-2">{s.items.map((i) => <li key={i} className="flex items-start gap-2 text-sm text-brand-gray"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-black" /><span>{i}</span></li>)}</ul>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1"><Link to={s.href} className="text-sm font-semibold text-brand-black underline underline-offset-4">{s.link}</Link>{s.secondary && <Link to={s.secondary.href} className="text-sm font-semibold text-brand-black underline underline-offset-4">{s.secondary.label}</Link>}</div>
        </article>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal className="mx-auto max-w-4xl">
        <h2 className={`${heading} text-center`}>How Pricing Works</h2>
        <p className="mt-5 text-center leading-relaxed text-brand-gray">Property maintenance pricing is quote-based. We don't publish fixed prices because the same "leak" can be a five-minute fix or hidden water damage. You approve a written quote before project work begins, and ongoing work-order terms are agreed upfront.</p>
        <ul className="mt-8 grid gap-3 text-brand-gray sm:grid-cols-2">{PRICE_FACTORS.map((f) => <li key={f} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-black" />{f}</li>)}</ul>
        <p className="mt-8 text-center text-sm text-brand-gray-muted">Looking for landlord-specific plans? See <Link to="/property-maintenance-rental-orlando" className="font-semibold text-brand-black underline">rental property maintenance</Link> or compare <Link to="/best-property-maintenance-orlando" className="font-semibold text-brand-black underline">the best property maintenance options in Orlando</Link>.</p>
      </Reveal></div></section>

      <section className="bg-surface-soft"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>How It Works</h2>
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-gold/40 lg:block" />{[
          { title: "Call or Submit", desc: "Phone 24/7 or send a work order with photos and access details." },
          { title: "Triage & Quote", desc: "We confirm urgency, the trades needed and a written quote or agreed terms." },
          { title: "One Team Dispatched", desc: "The right technicians arrive and coordinate every trade in sequence." },
          { title: "Photos & One Invoice", desc: "Completion photos and a single itemized invoice for your records." },
        ].map((step, index) => <div key={step.title} className="relative text-center lg:text-left"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-gold bg-surface-soft font-display text-2xl font-bold text-brand-black lg:mx-0">{index + 1}</div><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{step.title}</h3><p className="mt-2 text-sm text-brand-gray-muted">{step.desc}</p></div>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Our Work</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PLACEHOLDERS.map((label) => <ImagePlaceholder key={label} label={label} />)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Why Property Managers Choose FiveServ</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{WHY_POINTS.map((p) => <article key={p.title} className="br-card rounded-md border border-brand-gold/40 border-t-[3px] border-t-brand-gold bg-card p-6" style={FS_PATTERN_LIGHT}><p.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{p.title}</h3><p className="mt-3 text-sm text-brand-gray-muted">{p.desc}</p></article>)}</div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">{[{ n: "Plumbing", h: "/plumbing", i: Droplets }, { n: "Electrical", h: "/electrical", i: Zap }, { n: "AC Maintenance", h: "/ac-maintenance", i: Wind }, { n: "Drywall", h: "/drywall", i: Hammer }, { n: "Painting", h: "/painting", i: Paintbrush }, { n: "Make-Ready", h: "/make-ready", i: KeyRound }].map((l) => <Link key={l.h} to={l.h} className="inline-flex items-center gap-2 rounded-md border border-brand-gold bg-card px-4 py-2 text-sm font-semibold text-brand-black hover:bg-brand-gold"><l.i className="h-4 w-4" />{l.n}</Link>)}</div>
      </Reveal></div></section>

      <FaqAccordion title="Property Maintenance — Frequently Asked Questions" faqs={MAINTENANCE_FAQS} emitSchema />

      <section className="bg-brand-gold text-brand-black"><div className="container py-20 text-center"><Reveal>
        <h2 className={heading}>Need Something Fixed — Today or On Schedule?</h2>
        <p className="mx-auto mt-4 max-w-2xl">Tell us about the property and the problem. Get a free quote and one accountable team.</p>
        <div className="mt-8"><QuoteButton dark /></div>
        <p className="mt-5 font-display text-2xl font-bold"><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></p>
        <p className="mt-3 text-sm">24/7 emergency line. One call. One team. One invoice.</p>
      </Reveal></div></section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Serving Central Florida</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-center">{CITIES.map((city) => <p key={city.slug} className="text-base text-brand-gray"><span className="font-bold text-brand-black">Property Maintenance</span> in {city.name} {city.state}</p>)}</div>
      </Reveal></div></section>
    </div>
  );
};

export default MaintenancePage;
