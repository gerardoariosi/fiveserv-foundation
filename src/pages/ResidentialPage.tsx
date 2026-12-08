import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Droplets, Zap, Paintbrush, Hammer, Layers, Ruler, Wrench, CloudLightning, CheckCircle2, Phone, FileText, ShieldCheck, Building2, Camera, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/lib/Seo";
import SchemaOrg from "@/lib/SchemaOrg";
import { SITE, CITIES } from "@/lib/site-config";
import { RESIDENTIAL_FAQS } from "@/lib/service-faqs";
import { FS_PATTERN_DARK, FS_PATTERN_LIGHT } from "@/lib/fs-pattern";
import { useReveal } from "@/hooks/use-fiveserv";
import AIOverviewBlock from "@/components/fiveserv/AIOverviewBlock";
import FaqAccordion from "@/components/fiveserv/FaqAccordion";

const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
};

const KEYWORDS = [
  "home repair services Orlando", "home maintenance Orlando FL", "home maintenance services Orlando 2026",
  "handyman for homeowners Orlando", "home repair contractor Orlando", "house repairs near me Orlando",
  "plumbing and electrical repairs Orlando", "drywall repair Orlando home", "interior painting Orlando homeowners",
  "flooring repair Orlando", "home maintenance plan Orlando", "annual home maintenance checklist Florida",
  "hurricane season home prep Orlando", "home repair cost Orlando 2026", "licensed home repair company Central Florida",
  "Winter Park home repairs", "Kissimmee home maintenance", "Lake Nona home repair",
  "Windermere home maintenance", "Clermont home repairs",
];

const REPAIRS: { icon: typeof Hammer; title: string; visit: string; items: string[]; link?: { href: string; label: string } }[] = [
  { icon: Droplets, title: "Plumbing Repairs", visit: "Most small repairs: same or next visit, confirmed in quote",
    items: ["Leaking faucets and supply lines", "Running or clogged toilets", "Drains and garbage disposals", "Water heater repair or replacement"],
    link: { href: "/plumbing", label: "Plumbing" } },
  { icon: Zap, title: "Electrical Work", visit: "Most small repairs: same or next visit, confirmed in quote",
    items: ["Outlets and switches", "Light fixtures and ceiling fans", "Breaker and panel issues", "Licensed electricians for regulated work"],
    link: { href: "/electrical", label: "Electrical" } },
  { icon: Paintbrush, title: "Interior & Exterior Painting", visit: "Painting: scheduled by rooms and prep, confirmed in quote",
    items: ["Single rooms or whole-home repaints", "Walls, ceilings, doors and trim", "Exterior paint and touch-ups", "Floors and furniture protected"],
    link: { href: "/painting", label: "Painting" } },
  { icon: Hammer, title: "Drywall Repair", visit: "Drywall: patch and paint sequenced together when possible",
    items: ["Holes, cracks and dents", "Water-damage repairs", "Texture matching", "Paint-ready finish"],
    link: { href: "/drywall", label: "Drywall" } },
  { icon: Layers, title: "Flooring Repair & Install", visit: "Flooring: scheduled by square footage and prep, confirmed in quote",
    items: ["LVP, tile, laminate and carpet", "Damaged plank and tile replacement", "Removal of old flooring", "Baseboards and transitions"],
    link: { href: "/flooring", label: "Flooring" } },
  { icon: Ruler, title: "Carpentry & Trim", visit: "Carpentry: often bundled into the same visit as other repairs",
    items: ["Interior and exterior doors", "Baseboards, casing and crown", "Cabinet hinges and drawer slides", "Shelving and closet repairs"],
    link: { href: "/carpentry", label: "Carpentry" } },
  { icon: Wrench, title: "Handyman Punch Lists", visit: "Punch lists: several small tasks bundled into one visit",
    items: ["Your whole to-do list in one quote", "Caulking and weatherstripping", "Hardware, fixtures and mounting", "Minor repairs across every room"],
    link: { href: "/handyman-orlando", label: "Handyman services" } },
  { icon: CloudLightning, title: "Seasonal & Hurricane-Season Maintenance", visit: "Seasonal visits: scheduled ahead of storm season, confirmed in quote",
    items: ["Door and window caulking and seals", "Exterior trim and paint touch-ups", "Leak and water-stain checks", "Post-storm repair assessments"] },
];

const PRICE_FACTORS = [
  "Number of tasks bundled in one visit",
  "Materials and fixtures, and who supplies them",
  "Access and the age of the home",
  "Permits when the work requires them",
  "Hidden damage found once work is opened up",
  "Urgency and after-hours scheduling",
];

const WHY_POINTS = [
  { icon: FileText, title: "One team, one invoice", desc: "Every trade on your list is handled by one team and billed on a single itemized invoice." },
  { icon: ShieldCheck, title: "Licensed & insured", desc: "Licensed trades for regulated work; insurance certificates available on request." },
  { icon: Building2, title: "Same crews that maintain apartment communities", desc: "The crews that keep multifamily communities running bring the same process to your home." },
  { icon: Camera, title: "Photo documentation", desc: "Before and after photos of the work, kept with your quote and invoice." },
  { icon: Clock, title: "After-hours availability", desc: "Urgent issues like an active leak or lost power don't wait for business hours — call us any time." },
  { icon: MapPin, title: "18 Central Florida cities", desc: "Orlando, Kissimmee, Winter Park, Clermont and beyond, plus the Lake Nona and Windermere areas." },
];

const PLACEHOLDERS = [
  "Photo placeholder: Leaking kitchen faucet replaced in an Orlando single-family home.",
  "Photo placeholder: Drywall patch and repaint in a Winter Park living room.",
  "Photo placeholder: New ceiling fan and light fixture installed in a Kissimmee townhome bedroom.",
  "Photo placeholder: Damaged LVP planks replaced in a Lake Nona condo hallway.",
  "Photo placeholder: New baseboards and door trim installed in a Clermont family home.",
  "Photo placeholder: Exterior door and window caulking refreshed ahead of hurricane season in Windermere.",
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

const ResidentialPage = () => {
  const path = "/residential";
  const aiAnswer = "FiveServ Property Solutions provides home repair and maintenance for homeowners in Orlando FL and 18 Central Florida cities — plumbing, electrical, painting, drywall, flooring, carpentry and general handyman work with one licensed and insured team and one invoice. The same crews that maintain apartment communities handle single-family homes, townhomes and condos. Pricing is quote-based after a free assessment.";

  return (
    <div className="residential-page">
      <Seo
        title="Home Repair & Maintenance Services Orlando FL 2026 | FiveServ"
        description="Home repair & maintenance in Orlando & Central Florida: plumbing, electrical, paint, drywall, flooring & handyman. One team, one invoice. Free quote."
        path={path} keywords={KEYWORDS}
      />
      <SchemaOrg
        organization
        breadcrumbs={[
          { name: "Home", url: SITE.url },
          { name: "Services", url: `${SITE.url}/services` },
          { name: "Residential", url: `${SITE.url}${path}` },
        ]}
      />
      <AIOverviewBlock hidden answer={aiAnswer} />

      <section className="relative w-full bg-brand-black text-brand-white" style={FS_PATTERN_DARK}>
        <div className="container py-20 lg:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold text-brand-gold">Orlando FL · 2026 · Licensed & Insured</p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Home Repair & Maintenance Orlando FL (2026) — One Team for Your Whole House.</h1>
            <p className="mt-5 max-w-2xl text-lg text-brand-white/80">Plumbing, electrical, painting, drywall, flooring, carpentry and handyman work for single-family homes, townhomes and condos. One call, one team, one invoice.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteButton />
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal border-brand-white/40 bg-transparent py-3 text-brand-white hover:bg-brand-white/10 hover:text-brand-white"><a href={`tel:${SITE.phone}`}><Phone />Call {SITE.phone}</a></Button>
            </div>
          </Reveal>
          <Reveal className="mt-10 max-w-3xl">
            <div className="grid gap-5 rounded-md border-2 border-brand-gold bg-brand-black/80 p-6 text-center shadow-gold sm:grid-cols-3" style={FS_PATTERN_DARK}>
              {[{ title: "Free assessment", detail: "Written quote" }, { title: "One team", detail: "Every trade" }, { title: "One invoice", detail: "No vendor chasing" }].map((stat, index) => <div key={stat.title} className={index > 0 ? "sm:border-l sm:border-brand-gold/60 sm:pl-5" : ""}><p className="font-display text-xl font-bold text-brand-gold">{stat.title}</p><p className="mt-1 text-xs text-brand-white/75">{stat.detail}</p></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card"><div className="container py-12"><p className="max-w-4xl text-base leading-relaxed text-brand-gray sm:text-lg">{aiAnswer}</p></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}>
        <div className="container py-16 lg:py-20"><Reveal className="mx-auto max-w-4xl border-l-4 border-brand-gold pl-6 sm:pl-8">
          <p className="text-sm font-bold text-brand-black">Quick Answer</p>
          <h2 className={`mt-3 ${heading}`}>Who can handle all my home repairs in Orlando with one call?</h2>
          <p className="mt-5 leading-relaxed text-brand-gray">FiveServ Property Solutions is a licensed and insured home repair and maintenance team serving Orlando and 18 Central Florida cities. Instead of calling a plumber, an electrician, a painter and a handyman separately, homeowners give us one list and get one team and one invoice.</p>
          <ul className="mt-6 grid gap-3 text-brand-gray sm:grid-cols-2">{["Free assessment of your home and repair list", "Written quote before any work begins", "Licensed and insured trades", "Plumbing, electrical, paint, drywall and flooring in one visit when possible", "After-hours availability for urgent issues"].map((f) => <li key={f} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-black" />{f}</li>)}</ul>
          <div className="mt-7"><QuoteButton /></div>
        </Reveal></div>
      </section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Home Repairs We Handle</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-brand-gray-muted">What's included and what a typical visit looks like. Exact scope and schedule are confirmed in your written quote.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{REPAIRS.map((s) => <article key={s.title} className="br-card flex flex-col rounded-md border-t-[3px] border-brand-gold bg-surface-warm p-6" style={FS_PATTERN_LIGHT}>
          <s.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{s.title}</h3>
          <p className="mt-2 text-xs font-bold text-brand-gray">{s.visit}</p>
          <ul className="mt-4 flex-1 space-y-2">{s.items.map((i) => <li key={i} className="flex items-start gap-2 text-sm text-brand-gray"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-black" /><span>{i}</span></li>)}</ul>
          {s.link && <div className="mt-5"><Link to={s.link.href} className="text-sm font-semibold text-brand-black underline underline-offset-4">{s.link.label}</Link></div>}
        </article>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal className="mx-auto max-w-4xl">
        <h2 className={`${heading} text-center`}>How Pricing Works</h2>
        <p className="mt-5 text-center leading-relaxed text-brand-gray">Home repair pricing is quote-based. We don't publish fixed prices because the same repair can be simple in one house and involved in another. After a free assessment you get a written quote, and you approve it before work begins.</p>
        <ul className="mt-8 grid gap-3 text-brand-gray sm:grid-cols-2">{PRICE_FACTORS.map((f) => <li key={f} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-black" />{f}</li>)}</ul>
        <p className="mt-8 text-center text-sm text-brand-gray-muted">Want market context first? Read the Orlando cost guides for <Link to="/handyman-cost-orlando" className={linkClass}>handyman work</Link>, <Link to="/painting-cost-orlando" className={linkClass}>painting</Link> and <Link to="/flooring-cost-orlando" className={linkClass}>flooring</Link>.</p>
      </Reveal></div></section>

      <section className="bg-surface-soft"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>How It Works</h2>
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-gold/40 lg:block" />{[
          { title: "Call or Request", desc: "Call us or send the quote form with your address and repair list." },
          { title: "Free Assessment & Written Quote", desc: "We look at the work and send a written quote for you to approve." },
          { title: "One Team Does the Work", desc: "One team handles every trade on your list, bundled into as few visits as possible." },
          { title: "Photos, Walk-through & One Invoice", desc: "Completion photos, a final walk-through with you and a single itemized invoice." },
        ].map((step, index) => <div key={step.title} className="relative text-center lg:text-left"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-gold bg-surface-soft font-display text-2xl font-bold text-brand-black lg:mx-0">{index + 1}</div><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{step.title}</h3><p className="mt-2 text-sm text-brand-gray-muted">{step.desc}</p></div>)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Our Work</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PLACEHOLDERS.map((label) => <ImagePlaceholder key={label} label={label} />)}</div>
      </Reveal></div></section>

      <section className="bg-surface-warm" style={FS_PATTERN_LIGHT}><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Why Homeowners Choose FiveServ</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{WHY_POINTS.map((p) => <article key={p.title} className="br-card rounded-md border border-brand-gold/40 border-t-[3px] border-t-brand-gold bg-card p-6" style={FS_PATTERN_LIGHT}><p.icon className="h-9 w-9 text-brand-black" /><h3 className="mt-4 font-display text-xl font-bold text-brand-black">{p.title}</h3><p className="mt-3 text-sm text-brand-gray-muted">{p.desc}</p></article>)}</div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">{[{ n: "Plumbing", h: "/plumbing", i: Droplets }, { n: "Electrical", h: "/electrical", i: Zap }, { n: "Painting", h: "/painting", i: Paintbrush }, { n: "Drywall", h: "/drywall", i: Hammer }, { n: "Flooring", h: "/flooring", i: Layers }, { n: "Carpentry", h: "/carpentry", i: Ruler }, { n: "Handyman", h: "/handyman-orlando", i: Wrench }].map((l) => <Link key={l.h} to={l.h} className="inline-flex items-center gap-2 rounded-md border border-brand-gold bg-card px-4 py-2 text-sm font-semibold text-brand-black hover:bg-brand-gold"><l.i className="h-4 w-4" />{l.n}</Link>)}</div>
      </Reveal></div></section>

      <FaqAccordion title="Home Repair & Maintenance — Frequently Asked Questions" faqs={RESIDENTIAL_FAQS} emitSchema />

      <section className="bg-brand-gold text-brand-black"><div className="container py-20 text-center"><Reveal>
        <h2 className={heading}>Need Something Fixed at Home?</h2>
        <p className="mx-auto mt-4 max-w-2xl">Tell us what needs attention. Get a free assessment and a written quote before any work begins.</p>
        <div className="mt-8"><QuoteButton dark /></div>
        <p className="mt-5 font-display text-2xl font-bold"><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></p>
        <p className="mt-3 text-sm">One call. One team. One invoice.</p>
      </Reveal></div></section>

      <section className="bg-card"><div className="container py-20"><Reveal>
        <h2 className={`${heading} text-center`}>Serving Central Florida</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-center">{CITIES.map((city) => <p key={city.slug} className="text-base text-brand-gray"><span className="font-bold text-brand-black">Home Repair</span> in {city.name} {city.state}</p>)}</div>
      </Reveal></div></section>
    </div>
  );
};

export default ResidentialPage;
