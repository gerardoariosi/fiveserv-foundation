import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChefHat, Bath, Layers, Paintbrush, KeyRound, Building2, Trees, Hammer, CheckCircle2, Phone, FileText, ShieldCheck, Camera, CalendarClock, MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/lib/Seo";
import SchemaOrg from "@/lib/SchemaOrg";
import { SITE, CITIES } from "@/lib/site-config";
import { RENOVATIONS_FAQS } from "@/lib/service-faqs";
import { FS_PATTERN_DARK, FS_PATTERN_LIGHT } from "@/lib/fs-pattern";
import { useReveal } from "@/hooks/use-fiveserv";
import AIOverviewBlock from "@/components/fiveserv/AIOverviewBlock";
import FaqAccordion from "@/components/fiveserv/FaqAccordion";

const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
};

const KEYWORDS = [
  "renovation contractor Orlando", "home renovation Orlando FL", "remodeling contractor Orlando",
  "apartment renovation Orlando", "multifamily unit renovation Orlando", "CapEx renovation Central Florida",
  "value-add renovation Orlando", "rental property renovation Orlando", "unit upgrade cost Orlando 2026",
  "kitchen and bath renovation Orlando", "whole house remodel Orlando", "interior renovation Orlando",
  "common area renovation apartments Orlando", "renovation for landlords Orlando", "renovation cost Orlando 2026",
  "flooring and paint renovation Orlando", "Kissimmee renovation contractor", "Winter Park remodeling",
  "Lake Nona renovation", "licensed renovation contractor Central Florida",
];

type ScopeLink = { href: string; label: string };
const SCOPE: { icon: typeof Hammer; title: string; timeline: string; items: string[]; links: ScopeLink[] }[] = [
  { icon: ChefHat, title: "Kitchen Renovations", timeline: "Kitchen: timeline depends on cabinets and countertops, confirmed in scope",
    items: ["Cabinet replacement or refacing", "Countertops and backsplash", "Sinks, faucets and lighting", "Appliance installation"],
    links: [{ href: "/kitchen-remodel", label: "Kitchen remodel" }] },
  { icon: Bath, title: "Bathroom Renovations", timeline: "Bathroom: timeline depends on tile and plumbing scope, confirmed in scope",
    items: ["Tub, shower and tile work", "Vanities and tops", "Fixtures and toilets", "Moisture-ready finishes"],
    links: [{ href: "/bathroom-remodel", label: "Bathroom remodel" }] },
  { icon: Layers, title: "Flooring Replacement", timeline: "Flooring: scheduled by square footage and prep, confirmed in scope",
    items: ["LVP, tile and carpet", "Removal of old flooring", "Subfloor prep on Florida slabs", "Baseboards and transitions"],
    links: [{ href: "/flooring", label: "Flooring" }] },
  { icon: Paintbrush, title: "Interior Painting", timeline: "Paint: sequenced after repairs and before flooring where possible",
    items: ["Walls, ceilings and trim", "Drywall patching first", "Rental-grade or upgraded finishes", "Color changes and full repaints"],
    links: [{ href: "/painting", label: "Painting" }] },
  { icon: KeyRound, title: "Full Unit Upgrades / Value-Add", timeline: "Unit upgrade: typically 1–3 weeks per unit, confirmed in scope",
    items: ["Kitchen + bath + flooring + paint packages", "Lighting, hardware and fixtures", "Repeatable scope across units", "Phased by building or lease expiration"],
    links: [{ href: "/make-ready", label: "Make-ready" }] },
  { icon: Building2, title: "Common Areas & Amenities", timeline: "Common areas: phased to keep the property open",
    items: ["Leasing offices and clubhouses", "Fitness and mail rooms", "Hallways and stairwells", "Lighting and finish updates"],
    links: [] },
  { icon: Trees, title: "Exterior & Curb Appeal", timeline: "Exterior: scheduled around Florida weather",
    items: ["Exterior paint and trim", "Doors, railings and hardware", "Exterior lighting", "Entry and signage-area repairs"],
    links: [] },
  { icon: Hammer, title: "Drywall & Carpentry", timeline: "Drywall & carpentry: sequenced ahead of paint and finishes",
    items: ["Water-damage and hole repairs", "Texture matching", "Doors, trim and baseboards", "Shelving and built-in repairs"],
    links: [{ href: "/drywall", label: "Drywall" }, { href: "/carpentry", label: "Carpentry" }] },
];

const PRICE_FACTORS = [
  "Scope and finish level",
  "Number of units, and occupied vs. vacant",
  "Materials and who supplies them",
  "Permits when the work requires them",
  "Hidden damage found once work is opened up",
  "Timeline and phasing",
];

const WHY_POINTS = [
  { icon: FileText, title: "One PM, one invoice", desc: "One project manager runs every trade from scope to completion, billed on a single itemized invoice." },
  { icon: ShieldCheck, title: "Licensed & insured", desc: "Licensed trades for regulated work; insurance certificates available on request." },
  { icon: Camera, title: "Photo documentation", desc: "Progress and completion photos for owners, boards and your records." },
  { icon: CalendarClock, title: "Occupied-unit friendly scheduling", desc: "Phased work, agreed access windows and daily cleanup when residents stay in place." },
  { icon: MapPin, title: "18 Central Florida cities", desc: "Orlando, Kissimmee, Winter Park, Lake Nona area and beyond." },
  { icon: TrendingUp, title: "Built for property managers", desc: "Line-item scopes you can phase by budget, written for teams focused on NOI." },
];

const PLACEHOLDERS = [
  "Photo placeholder: Renovated apartment kitchen in Orlando with new countertops and LVP flooring.",
  "Photo placeholder: Updated rental bathroom in Kissimmee with new vanity, tile surround and fixtures.",
  "Photo placeholder: Full unit upgrade in a Winter Park multifamily building — fresh paint, new flooring and lighting.",
  "Photo placeholder: Renovated clubhouse and leasing office at a Central Florida apartment community.",
  "Photo placeholder: Exterior repaint and entry refresh on a Lake Nona rental home.",
  "Photo placeholder: Drywall and trim carpentry in progress during an Orlando whole-home remodel.",
];

const ImagePlaceholder = ({ label }: { label: string }) => (
  <figure className="flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-md border-[3px] border-brand-gold bg-surface-soft p-6 text-center" style={FS_PATTERN_LIGHT}>
    <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-gold font-display text-xl font-bold text-brand-black">FS</div>
    <figcaption className="text-sm leading-relaxed text-brand-gray">{label}</figcaption>
  </figure>
);

const heading = "font-display font-bold text-3xl sm:text-4xl leading-tight text-brand-black";
const linkClass = "font-semibold text-brand-black underline";
const QuoteButton = ({ dark = false }: { dark?: boolean }) => (
  <Button asChild size="lg" className={`h-auto min-h-12 max-w-full whitespace-normal py-3 text-center font-bold ${dark ? "bg-brand-black text-brand-white hover:bg-brand-gray" : "bg-brand-gold text-brand-black hover:bg-brand-gold-hover"}`}>
    <Link to="/contact">Request a Quote</Link>
  </Button>
);

const RenovationsPage = () => {
  const path = "/renovations";
  const aiAnswer = "FiveServ Property Solutions handles renovations and CapEx projects in Orlando FL and 18 Central Florida cities — kitchens, bathrooms, flooring, paint, full unit upgrades and common areas for property managers, landlords, HOAs and homeowners. One project manager runs scope to completion with photo documentation and one invoice. Pricing is quote-based after a free on-site walk-through.";

  return (
    <div className="renovations-page">
      <Seo
        title="Renovation Contractor Orlando FL 2026 | CapEx & Unit Upgrades | FiveServ"
        description="Renovations in Orlando & Central Florida: kitchens, baths, flooring, full unit upgrades & CapEx projects. One PM, one invoice. Free on-site quote."
        path={path} keywords={KEYWORDS}
      />
      <SchemaOrg
        organization
        breadcrumbs={[
          { name: "Home", url: SITE.url },
          { name: "Services", url: `${SITE.url}/services` },
          { name: "Renovations", url: `${SITE.url}${path}` },
        ]}
      />
      <AIOverviewBlock hidden answer={aiAnswer} />

      <section className="relative w-full bg-brand-black text-brand-white" style={FS_PATTERN_DARK}>
        <div className="container py-20 lg:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold text-brand-gold">Orlando FL · 2026 · Licensed & Insured</p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Renovation Contractor Orlando FL (2026) — CapEx, Unit Upgrades & Remodels.</h1>
            <p className="mt-5 max-w-2xl text-lg text-brand-white/80">Kitchens, baths, flooring, paint and full unit upgrades for multifamily, rentals and homes. One project manager, one line-item scope, one invoice.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteButton />
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal border-brand-white/40 bg-transparent py-3 text-brand-white hover:bg-brand-white/10 hover:text-brand-white"><a href={`tel:${SITE.phone}`}><Phone />Call {SITE.phone}</a></Button>
            </div>
          </Reveal>
          <Reveal className="mt-10 max-w-3xl">
            <div className="grid gap-5 rounded-md border-2 border-brand-gold bg-brand-black/80 p-6 text-center shadow-gold sm:grid-cols-3" style={FS_PATTERN_DARK}>
              {[{ title: "Free walk-through", detail: "Line-item scope" }, { title: "One PM", detail: "Scope to completion" }, { title: "One invoice", detail: "Every trade" }].map((stat, index) => <div key={stat.title} className={index > 0 ? "sm:border-l sm:border-brand-gold/60 sm:pl-5" : ""}><p className="font-display text-xl font-bold text-brand-gold">{stat.title}</p><p className="mt-1 text-xs text-brand-white/75">{stat.detail}</p></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card"><div className="container py-12"><p className="max-w-4xl text-base leading-relaxed text-brand-gray sm:text-lg">{aiAnswer}</p></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}>
        <div className="container py-16 lg:py-20"><Reveal className="mx-auto max-w-4xl border-l-4 border-brand-gold pl-6 sm:pl-8">
          <p className="text-sm font-bold text-brand-black">Quick Answer</p>
          <h2 className={`mt-3 ${heading}`}>Who does renovations for rentals and multifamily in Orlando?</h2>
          <p className="mt-5 leading-relaxed text-brand-gray">FiveServ Property Solutions is a licensed and insured renovation team serving Orlando and 18 Central Florida cities. Property managers use us for unit upgrades, value-add repositioning and common areas; homeowners and landlords use us for whole-unit refreshes that combine kitchen, bath, flooring and paint in one project.</p>
          <ul className="mt-6 grid gap-3 text-brand-gray sm:grid-cols-2">{["Free on-site walk-through", "Written line-item scope before any work", "One project manager from scope to completion", "Occupied and vacant units, phased by budget", "Photo documentation and one invoice"].map((f) => <li key={f} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-black" />{f}</li>)}</ul>
          <div className="mt-7"><QuoteButton /></div>
        </Reveal></div>
      </section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Renovation Scope — What We Handle</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-brand-gray-muted">Project types, what's included and how timelines are set. Exact scope and schedule are confirmed in your written quote.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{SCOPE.map((s) => <article key={s.title} className="br-card flex flex-col rounded-md border-t-[3px] border-brand-gold bg-surface-warm p-6" style={FS_PATTERN_LIGHT}>
          <s.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{s.title}</h3>
          <p className="mt-2 text-xs font-bold text-brand-gray">{s.timeline}</p>
          <ul className="mt-4 flex-1 space-y-2">{s.items.map((i) => <li key={i} className="flex items-start gap-2 text-sm text-brand-gray"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-black" /><span>{i}</span></li>)}</ul>
          {s.links.length > 0 && <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1">{s.links.map((l) => <Link key={l.href} to={l.href} className="text-sm font-semibold text-brand-black underline underline-offset-4">{l.label}</Link>)}</div>}
        </article>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal className="mx-auto max-w-4xl">
        <h2 className={`${heading} text-center`}>How Pricing Works</h2>
        <p className="mt-5 text-center leading-relaxed text-brand-gray">Renovation pricing is quote-based. We don't publish fixed prices because two units with the same floor plan can need very different work. After a free on-site walk-through you get a written line-item scope, and you approve it before work begins.</p>
        <ul className="mt-8 grid gap-3 text-brand-gray sm:grid-cols-2">{PRICE_FACTORS.map((f) => <li key={f} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-black" />{f}</li>)}</ul>
        <p className="mt-8 text-center text-sm text-brand-gray-muted">Want market context first? Read the Orlando cost guides for <Link to="/kitchen-remodel-cost-orlando" className={linkClass}>kitchen remodels</Link>, <Link to="/bathroom-remodel-cost-orlando" className={linkClass}>bathroom remodels</Link> and <Link to="/flooring-cost-orlando" className={linkClass}>flooring</Link>.</p>
      </Reveal></div></section>

      <section className="bg-surface-soft"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>How It Works</h2>
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-gold/40 lg:block" />{[
          { title: "Walk-through", desc: "We walk the unit, home or common area with you, free, and note goals and budget." },
          { title: "Line-item Scope & Quote", desc: "You receive a written scope by trade and material to review and approve." },
          { title: "Phased Build with One PM", desc: "One project manager sequences every trade and keeps you updated." },
          { title: "Photo Handoff & One Invoice", desc: "Completion photos, a final walk-through and a single itemized invoice." },
        ].map((step, index) => <div key={step.title} className="relative text-center lg:text-left"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-gold bg-surface-soft font-display text-2xl font-bold text-brand-black lg:mx-0">{index + 1}</div><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{step.title}</h3><p className="mt-2 text-sm text-brand-gray-muted">{step.desc}</p></div>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Our Work</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PLACEHOLDERS.map((label) => <ImagePlaceholder key={label} label={label} />)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Why Owners and Property Managers Choose FiveServ</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{WHY_POINTS.map((p) => <article key={p.title} className="br-card rounded-md border border-brand-gold/40 border-t-[3px] border-t-brand-gold bg-card p-6" style={FS_PATTERN_LIGHT}><p.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{p.title}</h3><p className="mt-3 text-sm text-brand-gray-muted">{p.desc}</p></article>)}</div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">{[{ n: "Kitchen Remodel", h: "/kitchen-remodel", i: ChefHat }, { n: "Bathroom Remodel", h: "/bathroom-remodel", i: Bath }, { n: "Flooring", h: "/flooring", i: Layers }, { n: "Painting", h: "/painting", i: Paintbrush }, { n: "Drywall", h: "/drywall", i: Hammer }, { n: "Make-Ready", h: "/make-ready", i: KeyRound }].map((l) => <Link key={l.h} to={l.h} className="inline-flex items-center gap-2 rounded-md border border-brand-gold bg-card px-4 py-2 text-sm font-semibold text-brand-black hover:bg-brand-gold"><l.i className="h-4 w-4" />{l.n}</Link>)}</div>
      </Reveal></div></section>

      <FaqAccordion title="Renovations — Frequently Asked Questions" faqs={RENOVATIONS_FAQS} emitSchema />

      <section className="bg-brand-gold text-brand-black"><div className="container py-20 text-center"><Reveal>
        <h2 className={heading}>Planning a Renovation or CapEx Project?</h2>
        <p className="mx-auto mt-4 max-w-2xl">Tell us about the property and the goal. Get a free on-site walk-through and a written line-item quote.</p>
        <div className="mt-8"><QuoteButton dark /></div>
        <p className="mt-5 font-display text-2xl font-bold"><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></p>
        <p className="mt-3 text-sm">One project manager. One scope. One invoice.</p>
      </Reveal></div></section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Serving Central Florida</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-center">{CITIES.map((city) => <p key={city.slug} className="text-base text-brand-gray"><span className="font-bold text-brand-black">Renovations</span> in {city.name} {city.state}</p>)}</div>
      </Reveal></div></section>
    </div>
  );
};

export default RenovationsPage;
