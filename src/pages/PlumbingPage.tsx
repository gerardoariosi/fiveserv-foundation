import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  Droplets,
  FileText,
  Flame,
  MapPin,
  Phone,
  RefreshCw,
  Settings,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/lib/Seo";
import SchemaOrg from "@/lib/SchemaOrg";
import { CITIES, SITE } from "@/lib/site-config";
import { FS_PATTERN_DARK, FS_PATTERN_LIGHT } from "@/lib/fs-pattern";
import { useReveal } from "@/hooks/use-fiveserv";
import AIOverviewBlock from "@/components/fiveserv/AIOverviewBlock";
import FaqAccordion from "@/components/fiveserv/FaqAccordion";

const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
};

const KEYWORDS = [
  "plumber Orlando FL 2026",
  "emergency plumber Orlando",
  "24 hour plumber Orlando",
  "plumber cost Orlando",
  "slab leak repair Orlando",
  "slab leak repair cost Orlando",
  "leak detection Orlando",
  "drain cleaning Orlando",
  "hydro jetting Orlando",
  "water heater repair Orlando",
  "water heater replacement cost Orlando",
  "tankless water heater Orlando",
  "toilet repair Orlando",
  "faucet installation Orlando",
  "repipe Orlando",
  "garbage disposal installation Orlando",
  "hard water plumbing Orlando",
  "rental property plumbing Orlando",
  "property manager plumber Central Florida",
  "licensed plumber Kissimmee",
  "plumber Winter Park",
  "multifamily plumbing Orlando",
];

const COST_RANGES = [
  { service: "Service call / minor repair", range: "~$150–$400", note: "Straightforward diagnosis and minor repairs; the approved scope determines the final price." },
  { service: "Drain cleaning", range: "~$150–$350", note: "Standard clearing; hydro jetting and difficult mainline access generally cost more." },
  { service: "Water heater repair", range: "~$150–$600", note: "The failed part, heater type, access and required testing affect the repair." },
  { service: "Tank water heater replacement", range: "~$1,500–$3,500", note: "Capacity, fuel source, venting, code requirements and installation conditions affect the total." },
  { service: "Tankless water heater", range: "~$2,500–$5,500", note: "Equipment, gas or electrical capacity, venting and conversion work can change the scope." },
  { service: "Slab leak spot repair", range: "~$800–$4,000", note: "Location and access are major factors; rerouting or repiping can be substantially higher." },
  { service: "After-hours / holiday calls", range: "Higher than standard-hours rates", note: "Timing, demand and the required trade response are confirmed before dispatch." },
];

type PlumbingService = {
  icon: LucideIcon;
  title: string;
  desc: string;
  checklist: string[];
  links: { href: string; label: string }[];
};

const PLUMBING_SERVICES: PlumbingService[] = [
  {
    icon: Droplets,
    title: "Emergency Leak & Slab Leak Repair",
    desc: "Diagnosis and repair for active leaks, burst supply lines and water suspected beneath an Orlando slab foundation.",
    checklist: ["Leak isolation and source investigation", "Slab-leak access and repair options", "Burst pipe and supply-line repair", "Repair testing and completion photos"],
    links: [{ href: "/emergency-repair-orlando", label: "See emergency repair response" }],
  },
  {
    icon: RefreshCw,
    title: "Drain Cleaning & Hydro Jetting",
    desc: "Clearing for slow or blocked kitchen, bathroom, laundry and mainline drains, with the method matched to the blockage.",
    checklist: ["Fixture and branch-line clogs", "Mainline blockage assessment", "Snaking or hydro jetting as scoped", "Flow testing after clearing"],
    links: [{ href: "/maintenance", label: "Coordinate recurring property maintenance" }],
  },
  {
    icon: Flame,
    title: "Water Heater Repair & Replacement",
    desc: "Repair and replacement options for tank and tankless systems, including hard-water-related performance problems.",
    checklist: ["No-hot-water diagnosis", "Tank and tankless repairs", "Replacement and conversion options", "Startup, safety checks and testing"],
    links: [{ href: "/maintenance", label: "Add water heaters to a maintenance plan" }],
  },
  {
    icon: Wrench,
    title: "Fixtures, Toilets, Faucets & Disposals",
    desc: "Repair and installation for the plumbing fixtures homeowners, landlords and tenants use every day.",
    checklist: ["Toilet repair and replacement", "Faucet and valve installation", "Garbage disposal installation", "Supply lines, shutoffs and leak checks"],
    links: [
      { href: "/bathroom-remodel", label: "Plan bathroom fixtures" },
      { href: "/kitchen-remodel", label: "Plan kitchen fixtures" },
    ],
  },
  {
    icon: Settings,
    title: "Repipes & Supply Lines",
    desc: "Repair and replacement planning for aging or damaged supply piping, with material and access options explained first.",
    checklist: ["Copper, PEX, CPVC and polybutylene assessment", "Localized supply-line replacement", "Reroute and repipe options", "Pressure and leak testing"],
    links: [{ href: "/property-maintenance-rental-orlando", label: "Plan rental-property plumbing work" }],
  },
  {
    icon: Building2,
    title: "Rental & Multifamily Make-Ready Plumbing",
    desc: "Turnover plumbing coordinated with the other approved trades so a vacant unit can move toward inspection and relisting.",
    checklist: ["Turnover leak and fixture punch list", "Water heater and drain coordination", "Occupied-unit scheduling when approved", "Photo report and consolidated invoice"],
    links: [
      { href: "/make-ready", label: "Coordinate a complete make-ready" },
      { href: "/property-maintenance-rental-orlando", label: "See rental property services" },
    ],
  },
];

const COST_FACTORS = [
  { factor: "Time of call", effect: "After-hours, weekend and holiday response can cost more than a standard-hours appointment." },
  { factor: "Access: slab vs. wall", effect: "Concrete access, finished surfaces and difficult pipe locations require more labor than an exposed connection." },
  { factor: "Pipe material", effect: "Copper, PEX, CPVC and legacy polybutylene require different repair methods, fittings and replacement planning." },
  { factor: "Hard-water scale", effect: "Mineral buildup can restrict flow and affect valves, heaters and fixtures, changing the parts and labor needed." },
  { factor: "Permits and code work", effect: "When required, permitting, venting, electrical or gas upgrades and inspection requirements add scope." },
  { factor: "Parts and equipment", effect: "The failed component, fixture quality, heater type and whether specialty equipment is needed affect the quote." },
];

const WHY_POINTS = [
  { icon: ShieldCheck, title: "Licensed plumbers", desc: "Plumbing diagnosis and repair by licensed plumbers, not handymen guessing at the source." },
  { icon: Clock, title: "24/7 dispatch", desc: "Call any time for urgent plumbing; the dispatcher confirms availability and an arrival window." },
  { icon: Camera, title: "Photo report", desc: "Completion photos document the approved repair and testing for your property records." },
  { icon: FileText, title: "One invoice across trades", desc: "Approved plumbing, drywall and paint work can be coordinated through FiveServ on one invoice." },
  { icon: Building2, title: "Property-manager ready", desc: "Written scopes, access coordination and completion reporting for rentals and multifamily properties." },
  { icon: MapPin, title: "18 Central Florida cities", desc: "One plumbing contact for homes, rentals and multifamily properties across the service area." },
];

const FAQS = [
  { q: "How much does a plumber cost in Orlando in 2026?", a: "Typical Orlando market ranges in 2026 are about $150–$400 for a service call or minor repair, $150–$350 for standard drain cleaning, $150–$600 for water heater repair and $800–$4,000 for a slab-leak spot repair. Tank water heater replacement commonly ranges around $1,500–$3,500 and tankless work around $2,500–$5,500. These are illustrative market ranges, not guaranteed FiveServ prices. Your final price follows diagnosis and a written quote based on access, parts, pipe material and scope." },
  { q: "How much does an emergency plumber cost after hours in Orlando?", a: "After-hours, weekend and holiday plumbing generally costs more than the same work during standard business hours because of dispatch timing and demand. The repair itself still depends on the failure, access, parts and whether water or damaged finishes must be addressed. FiveServ confirms the dispatch terms and provides a written scope before major work; no fixed after-hours price is guaranteed from a market range." },
  { q: "How much does slab leak repair cost in Orlando?", a: "A typical Orlando market range for a slab-leak spot repair is approximately $800–$4,000 in 2026. Locating the leak, breaking and restoring access, pipe depth and the repair method all affect cost. A reroute or broader repipe can be substantially higher than a spot repair. These figures are illustrative market ranges, not a guaranteed FiveServ quote; diagnosis comes first." },
  { q: "What are the signs of a slab leak?", a: "Possible signs include an unexplained increase in water use, the sound of running water when fixtures are off, warm or damp floor areas, reduced pressure, cracks or persistent moisture near the foundation. These signs can have other causes, so avoid breaking the slab before the source is investigated. Shut off water if an active leak is causing damage and request professional diagnosis." },
  { q: "Should I repair or replace my water heater?", a: "Repair may make sense when the tank is sound and a serviceable component has failed. Replacement becomes more likely when the tank is leaking, the unit is near the end of its useful life, repairs are recurring or capacity no longer fits the property. FiveServ diagnoses the heater and explains repair and replacement options, including parts, code-related work and efficiency considerations, before you approve the scope." },
  { q: "How do tank and tankless water heater costs compare in Orlando?", a: "Typical 2026 Orlando market ranges are approximately $1,500–$3,500 for tank water heater replacement and $2,500–$5,500 for tankless work. Tankless equipment and installation can cost more upfront, especially when gas, electrical or venting changes are required. Actual operating costs and savings depend on usage and the existing system. These are market ranges, not guaranteed FiveServ prices." },
  { q: "Does Orlando hard water damage pipes and water heaters?", a: "Central Florida's mineral content can contribute to scale on heating elements, inside water heaters and around valves and fixtures. Scale may reduce efficiency, restrict flow and shorten component life, but it does not affect every plumbing material or system in the same way. An assessment can identify buildup and whether cleaning, service, treatment or replacement is appropriate." },
  { q: "How fast can you arrive for a plumbing emergency?", a: "FiveServ accepts urgent plumbing calls 24/7. Arrival time depends on your location, current call volume, traffic and the required plumber or equipment; the dispatcher confirms the available response window rather than promising a universal arrival time. If water is actively flowing, shut off the nearest safe valve or the main supply and avoid electrical hazards while waiting." },
  { q: "Do you handle drywall and paint after a leak?", a: "Yes. Once the plumbing repair is complete and the affected area is ready, FiveServ can coordinate approved drywall and painting work so you do not have to hire separate finish contractors. Drying, hidden damage and any specialist remediation are assessed separately. The approved trades can be documented with photos and consolidated on one invoice." },
  { q: "Do you work with property managers and rental properties?", a: "Yes. FiveServ supports landlords, property managers and multifamily teams with emergency repairs, fixture work, water heaters, drains, repipes and make-ready plumbing. We coordinate access and approval requirements, provide a written scope and completion photos, and can consolidate approved plumbing and related trades on one invoice across 18 Central Florida cities." },
];

const PLACEHOLDERS = [
  "Photo placeholder: Slab-leak diagnosis in an Orlando home before access and repair options are approved.",
  "Photo placeholder: Mainline drain cleaning in Kissimmee with flow testing after the blockage is cleared.",
  "Photo placeholder: Tank water heater replacement in Winter Park with completed connections and safety checks.",
  "Photo placeholder: Tankless water heater installation in Central Florida with new venting and controls.",
  "Photo placeholder: Rental-unit fixture and shutoff repairs documented for a property manager's turnover file.",
  "Photo placeholder: Drywall and paint restoration coordinated after an approved plumbing leak repair.",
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
    <Link to="/contact">Get a Free Plumbing Quote</Link>
  </Button>
);

const PlumbingPage = () => {
  const path = "/plumbing";
  const aiAnswer = "FiveServ Property Solutions provides 24/7 licensed plumbing in Orlando FL and 18 Central Florida cities in 2026 — leak and slab leak repair, drain cleaning, water heater repair and replacement, fixtures and repipes; free written quote, photo report, one invoice.";
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}${path}#service`,
    name: "Plumbing Services Orlando FL",
    serviceType: "Plumbing",
    url: `${SITE.url}${path}`,
    description: aiAnswer,
    provider: { "@type": "LocalBusiness", "@id": `${SITE.url}/#organization`, name: SITE.name },
    areaServed: CITIES.map((city) => ({ "@type": "City", name: `${city.name} ${city.state}` })),
  };

  return (
    <div className="plumbing-page">
      <Seo
        title="Plumbing Services Orlando FL 2026 | 24/7 Plumber, Leaks & Water Heaters | FiveServ"
        description="24/7 licensed plumbing in Orlando FL — leak & slab leak repair, drain cleaning, water heater repair/replacement, fixtures. Free same-day quote, photo report."
        path={path}
        keywords={KEYWORDS}
      />
      <SchemaOrg
        organization
        breadcrumbs={[
          { name: "Home", url: SITE.url },
          { name: "Services", url: `${SITE.url}/services` },
          { name: "Plumbing", url: `${SITE.url}${path}` },
        ]}
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(serviceSchema)}</script></Helmet>
      <AIOverviewBlock hidden answer={aiAnswer} />

      <style>{`
        .plumbing-page { --brand-gold: 50.5882352941 100% 50%; --brand-black: 0 0% 10.1960784314%; }
        .plumbing-page h1, .plumbing-page h2, .plumbing-page h3 { letter-spacing: 0; }
        .plumbing-page .br-card { transition: transform 300ms ease, box-shadow 300ms ease; }
        .plumbing-page .br-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-gold); }
        @media (prefers-reduced-motion: reduce) {
          .plumbing-page .br-card { transition: none; }
          .plumbing-page .br-card:hover { transform: none; }
        }
      `}</style>

      <section className="relative w-full bg-brand-black text-brand-white" style={FS_PATTERN_DARK}>
        <div className="container py-20 lg:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold text-brand-gold">Orlando FL · 2026 · Licensed & Insured</p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Plumbing Services Orlando FL (2026) — 24/7 Leaks, Drains & Water Heaters.</h1>
            <p className="mt-5 max-w-2xl text-lg text-brand-white/80">Licensed plumbers for leaks, slab foundations, blocked drains, water heaters, fixtures and repipes. Diagnose first, approve a written quote, then fix and test.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteButton />
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal border-brand-white/40 bg-transparent py-3 text-brand-white hover:bg-brand-white/10 hover:text-brand-white"><a href={`tel:${SITE.phone}`}><Phone />Call {SITE.phone}</a></Button>
            </div>
          </Reveal>
          <Reveal className="mt-10 max-w-3xl">
            <div className="grid gap-5 rounded-md border-2 border-brand-gold bg-brand-black/80 p-6 text-center shadow-gold sm:grid-cols-3" style={FS_PATTERN_DARK}>
              {[
                { title: "24/7 dispatch", detail: "Urgent plumbing calls" },
                { title: "Photo report on every job", detail: "Repair documented" },
                { title: "18 Cities", detail: "Central Florida" },
              ].map((stat, index) => <div key={stat.title} className={index > 0 ? "sm:border-l sm:border-brand-gold/60 sm:pl-5" : ""}><p className="font-display text-xl font-bold text-brand-gold">{stat.title}</p><p className="mt-1 text-xs text-brand-white/75">{stat.detail}</p></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card"><div className="container py-12"><p className="max-w-4xl text-base leading-relaxed text-brand-gray sm:text-lg">{aiAnswer}</p></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}>
        <div className="container py-16 lg:py-20"><Reveal className="mx-auto max-w-5xl border-l-4 border-brand-gold pl-5 sm:pl-8">
          <p className="text-sm font-bold text-brand-black">Quick Answer</p>
          <h2 className={`mt-3 ${heading}`}>How much does a plumber cost in Orlando in 2026?</h2>
          <p className="mt-5 leading-relaxed text-brand-gray">The figures below are <strong>typical Orlando market ranges in 2026, not guaranteed FiveServ prices</strong>. Your final price comes after on-site diagnosis and approval of a written line-item quote.</p>
          <div className="mt-7 overflow-hidden rounded-md border border-brand-gold/40 bg-card">
            {COST_RANGES.map((row) => <div key={row.service} className="border-b border-border p-5 last:border-b-0 sm:grid sm:grid-cols-[1fr_auto] sm:gap-6">
              <div><h3 className="font-display text-lg font-bold text-brand-black">{row.service}</h3><p className="mt-2 text-sm leading-relaxed text-brand-gray-muted">{row.note}</p></div>
              <p className="mt-3 font-bold text-brand-black sm:mt-0 sm:max-w-56 sm:text-right">{row.range}</p>
            </div>)}
          </div>
          <p className="mt-6 leading-relaxed text-brand-gray">Orlando's slab foundations can make leak access more involved, while hard-water scale can add wear to water heaters, valves and fixtures. Both are common cost drivers. After-hours and holiday calls also cost more than standard-hours work.</p>
          <div className="mt-7"><QuoteButton /></div>
        </Reveal></div>
      </section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Plumbing Services We Handle</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-brand-gray-muted">From an urgent leak to a multifamily turnover, the approved scope and repair method are confirmed before work begins.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">{PLUMBING_SERVICES.map((service) => <article key={service.title} className="br-card rounded-md border-t-[3px] border-brand-gold bg-surface-warm p-6" style={FS_PATTERN_LIGHT}>
          <service.icon className="h-9 w-9 text-brand-black" />
          <h3 className="mt-4 font-display text-2xl font-bold text-brand-black">{service.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-brand-gray">{service.desc}</p>
          <ul className="mt-5 space-y-3">{service.checklist.map((item) => <li key={item} className="flex items-start gap-3 text-sm text-brand-gray"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-black" /><span>{item}</span></li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">{service.links.map((link) => <Link key={link.href + link.label} to={link.href} className="font-semibold text-brand-black underline underline-offset-4">{link.label}</Link>)}</div>
        </article>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>What Changes a Plumbing Price?</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-brand-gray-muted">Two similar symptoms can require very different repairs. These factors explain why an on-site diagnosis matters.</p>
        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-md border border-brand-gold/40 bg-card">
          <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 bg-brand-black p-5 font-bold text-brand-white sm:grid"><span>Cost factor</span><span>How it changes the work</span></div>
          {COST_FACTORS.map((row) => <div key={row.factor} className="grid gap-2 border-b border-border p-5 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6"><h3 className="font-display text-lg font-bold text-brand-black">{row.factor}</h3><p className="text-sm leading-relaxed text-brand-gray">{row.effect}</p></div>)}
        </div>
      </Reveal></div></section>

      <section className="bg-surface-soft"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>How It Works</h2>
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-gold/40 lg:block" />
          {[
            { title: "Call or Request", desc: "Tell us the symptoms, property address, access details and whether water is actively leaking." },
            { title: "Diagnose & Quote", desc: "We investigate the source and provide a written line-item quote before major work." },
            { title: "Fix & Test", desc: "The approved plumbing repair is completed and the fixture, drain or pipe is tested." },
            { title: "Photos & One Invoice", desc: "Receive a completion photo report and one invoice for the approved work." },
          ].map((step, index) => <div key={step.title} className="relative text-center lg:text-left"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-gold bg-surface-soft font-display text-2xl font-bold text-brand-black lg:mx-0">{index + 1}</div><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{step.title}</h3><p className="mt-2 text-sm text-brand-gray-muted">{step.desc}</p></div>)}
        </div>
      </Reveal></div></section>

      <section className="bg-brand-black text-brand-white" style={FS_PATTERN_DARK}><div className="container py-20 text-center"><Reveal>
        <h2 className="font-display text-3xl font-bold leading-tight text-brand-gold sm:text-4xl">Free written quote — same-day response</h2>
        <p className="mx-auto mt-5 max-w-2xl text-brand-white/80">Describe the plumbing problem and send photos when safe. Emergency work still requires diagnosis, and your final scope and price are confirmed before major work.</p>
        <div className="mt-8"><QuoteButton /></div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Our Work</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-brand-gray-muted">Descriptive project placeholders are shown here; no project photography is published on this page.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PLACEHOLDERS.map((label) => <ImagePlaceholder key={label} label={label} />)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Why Homeowners and Property Managers Choose FiveServ</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{WHY_POINTS.map((point) => <article key={point.title} className="br-card rounded-md border border-brand-gold/40 border-t-[3px] border-t-brand-gold bg-card p-6" style={FS_PATTERN_LIGHT}><point.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{point.title}</h3><p className="mt-3 text-sm text-brand-gray-muted">{point.desc}</p></article>)}</div>
      </Reveal></div></section>

      <FaqAccordion title="Plumbing Services — Frequently Asked Questions" faqs={FAQS} emitSchema />

      <section className="bg-brand-gold text-brand-black"><div className="container py-20 text-center"><Reveal>
        <h2 className={heading}>Need a Plumber in Orlando?</h2>
        <p className="mx-auto mt-4 max-w-2xl">Get a free written quote for leaks, drains, water heaters, fixtures or repipes. Urgent calls are accepted 24/7.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><QuoteButton dark /><Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal border-brand-black bg-transparent py-3 font-bold text-brand-black hover:bg-brand-black hover:text-brand-white"><a href={`tel:${SITE.phone}`}><Phone />Call {SITE.phone}</a></Button></div>
        <p className="mt-5 text-sm">Plumbing plus approved drywall, paint and property repairs. One call. One invoice.</p>
      </Reveal></div></section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Serving Central Florida</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-center">{CITIES.map((city) => <p key={city.slug} className="text-base text-brand-gray"><span className="font-bold text-brand-black">Plumbing Services</span> in {city.name} {city.state}</p>)}</div>
      </Reveal></div></section>
    </div>
  );
};

export default PlumbingPage;
