import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "../assets/mark-lt.svg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LT Dev Studio — Websites that bring in the right enquiries" },
      {
        name: "description",
        content:
          "LT Dev Studio builds fast, modern websites for South African businesses that want better credibility, clearer messaging, and more enquiries. 5.0 on Google.",
      },
      { property: "og:title", content: "LT Dev Studio — Web Design South Africa" },
      {
        property: "og:description",
        content:
          "Fast, modern, credibility-first websites that turn visitors into enquiries. South Africa-based studio. Open 24/7.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const services = [
  {
    n: "[01]",
    t: "Business Websites",
    d: "Custom corporate presences that establish authority within seconds.",
  },
  {
    n: "[02]",
    t: "eCommerce",
    d: "Scalable storefronts built for South African payment flows and speed.",
  },
  {
    n: "[03]",
    t: "Landing Pages",
    d: "Single-purpose pages engineered strictly for lead conversion.",
  },
  {
    n: "[04]",
    t: "UI / UX Design",
    d: "Interfaces that remove friction and guide visitors to the next step.",
  },
];

const results = [
  {
    n: "01",
    t: "Faster websites",
    d: "Performance-focused builds that improve user experience and keep people on your site longer.",
  },
  {
    n: "02",
    t: "More trust",
    d: "Clean design, clear messaging, and professional structure that make your business look credible.",
  },
  {
    n: "03",
    t: "More enquiries",
    d: "Clear calls to action that guide visitors to contact you, request a quote, or book a call.",
  },
];

const testimonials = [
  {
    q: "The website made our business look much more professional. It clearly shows our services and makes it easier for clients to understand what we offer and get in touch.",
    name: "Mpilonde Projects",
    role: "Service-based business website",
  },
  {
    q: "The website is clean, professional, and much easier for clients to navigate. It clearly presents our services and makes the business look more structured.",
    name: "InfoTech Managed Solutions",
    role: "IT and business services website",
  },
  {
    q: "The website presents our engineering services clearly and professionally. It helps clients understand what we do and gives the business a more credible online presence.",
    name: "Mshengu Hanson",
    role: "Engineering services website",
  },
];

const process = [
  { n: "01", t: "Discovery", d: "We start with your goal, audience, services, and the result your website needs to achieve." },
  { n: "02", t: "Structure & Design", d: "Your content, layout, and user journey are shaped before development begins." },
  { n: "03", t: "Build & Refine", d: "The site is developed, tested, optimized, and refined for mobile, speed, and usability." },
  { n: "04", t: "Launch & Support", d: "After launch, support remains available for updates, fixes, and continued improvements." },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/20">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
<a href="#top" className="flex items-center">
  <img
    src={logo}
    alt="LT Dev Studio"
    className="h-10 w-auto"
  />
</a>
          <div className="hidden md:flex gap-8 text-sm font-mono uppercase tracking-widest">
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">Work</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <a href="#contact" className="hover:text-primary transition-colors text-primary font-bold">Get Quote</a>
          </div>
          <a href="tel:0754875016" className="md:hidden text-primary font-mono text-sm">Call</a>
        </div>
      </nav>

      {/* Hero */}
      <header id="top" className="relative pt-20 md:pt-28 pb-24 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-mono mb-6 animate-reveal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              5.0 ON GOOGLE • SOUTH AFRICA • OPEN 24/7
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight leading-[0.95] mb-8 animate-reveal [animation-delay:100ms] text-balance">
              Websites that <span className="text-primary">work</span> for your business.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[55ch] mb-10 animate-reveal [animation-delay:200ms] text-pretty">
              LT Dev Studio builds fast, modern websites for South African businesses that
              want better credibility, clearer messaging, and more enquiries.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4 animate-reveal [animation-delay:300ms]">
              <a
                href="#contact"
                className="bg-foreground text-background px-6 md:px-8 py-3 md:py-4 rounded-full font-display font-extrabold hover:bg-primary transition-all duration-300"
              >
                Get a Free Quote
              </a>
              <a
                href="https://wa.me/27754875016"
                target="_blank"
                rel="noreferrer"
                className="border border-border px-6 md:px-8 py-3 md:py-4 rounded-full font-display font-extrabold hover:border-foreground transition-all"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 opacity-[0.06] pointer-events-none">
          <div className="font-mono text-[20vw] font-extrabold tracking-tighter leading-none select-none text-foreground">
            DEV
          </div>
        </div>
      </header>

      {/* Pillars */}
      <section className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-px bg-border border border-border">
          {[
            { t: "Attract the right clients", d: "Bring in people actually looking for your service." },
            { t: "Build trust fast", d: "Look professional within seconds of landing on the page." },
            { t: "Convert visitors", d: "Turn traffic into real, qualified enquiries." },
          ].map((p) => (
            <div key={p.t} className="bg-background p-8">
              <h3 className="text-xl font-display font-extrabold mb-3">{p.t}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Solution / Outcome */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">
              01 / How we help
            </h2>
            <div className="h-px flex-1 mx-8 bg-border animate-line"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { tag: "The problem", t: "Unclear messaging costs enquiries.", d: "Your website may look okay, but it isn't clearly explaining why people should contact you." },
              { tag: "The solution", t: "Clear, fast, professional builds.", d: "We create a website that guides visitors toward the next step — without the noise." },
              { tag: "The outcome", t: "Stronger presence. More enquiries.", d: "A site that builds trust on first impression and converts traffic into real leads." },
            ].map((b) => (
              <div key={b.tag} className="space-y-4">
                <div className="font-mono text-primary text-xs uppercase tracking-widest">{b.tag}</div>
                <h3 className="text-2xl font-display font-extrabold tracking-tight text-balance">{b.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">
              02 / Capabilities
            </h2>
            <div className="h-px flex-1 mx-8 bg-border animate-line"></div>
          </div>
          <div className="grid md:grid-cols-4 gap-px bg-border border border-border">
            {services.map((s) => (
              <div key={s.n} className="bg-background p-8 hover:bg-primary/5 transition-colors">
                <div className="font-mono text-primary mb-12">{s.n}</div>
                <h3 className="text-2xl font-display font-extrabold mb-4">{s.t}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] opacity-50 mb-6">
              03 / Results you can expect
            </h2>
            <p className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-tight text-balance">
              A better website should help your business look credible, load faster, and
              generate more enquiries.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {results.map((r) => (
              <div key={r.n} className="bg-foreground p-8 hover:bg-primary/5 transition-colors">
                <div className="font-mono text-primary mb-12">[{r.n}]</div>
                <h3 className="text-2xl font-display font-extrabold mb-4">{r.t}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="proof" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">
              04 / What clients experience
            </h2>
            <div className="hidden md:flex items-center gap-2 text-xs font-mono">
              <span className="text-primary">★★★★★</span>
              <span className="text-muted-foreground uppercase tracking-widest">5.0 Google</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-background p-8 flex flex-col gap-8">
                <div className="text-primary font-mono text-2xl leading-none">"</div>
                <blockquote className="text-base leading-relaxed text-pretty flex-1">
                  {t.q}
                </blockquote>
                <figcaption className="border-t border-border pt-6">
                  <div className="font-display font-extrabold">{t.name}</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-1">
                    {t.role}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">
              05 / How projects move
            </h2>
            <div className="h-px flex-1 mx-8 bg-border animate-line"></div>
          </div>
          <div className="grid md:grid-cols-4 gap-px bg-border border border-border">
            {process.map((p) => (
              <div key={p.n} className="bg-background p-8">
                <div className="font-mono text-primary text-sm mb-8">{p.n} —</div>
                <h3 className="text-xl font-display font-extrabold mb-3">{p.t}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 md:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-6 text-balance">
              Ready to build a website that works?
            </h2>
            <p className="text-muted-foreground mb-10 text-lg text-pretty">
              Tell us what you need and we'll help you choose the best option for your
              business. Responses within 2 hours, 24/7.
            </p>
            <div className="space-y-3">
              <a
                href="tel:0754875016"
                className="block p-6 border border-border rounded-xl hover:border-primary transition-colors group"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                  Call
                </p>
                <p className="text-2xl font-display font-extrabold group-hover:text-primary transition-colors">
                  075 487 5016
                </p>
              </a>
              <a
                href="https://wa.me/27754875016"
                target="_blank"
                rel="noreferrer"
                className="block p-6 border border-border rounded-xl hover:border-primary transition-colors group"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                  WhatsApp
                </p>
                <p className="text-2xl font-display font-extrabold group-hover:text-primary transition-colors">
                  Chat now →
                </p>
              </a>
            </div>
          </div>
          <div className="bg-card p-8 md:p-10 rounded-2xl ring-1 ring-black/5 shadow-xl">

            <form
  className="space-y-6"
  method="POST"
  action="/api/form_handler.php"
>
  <input type="hidden" name="form_type" value="contact" />

  <input
    type="text"
    name="_gotcha"
    className="hidden"
    tabIndex={-1}
    autoComplete="off"
  />

  <div className="grid grid-cols-2 gap-4">
    <div className="space-y-2">
      <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        Name
      </label>
      <input
        name="name"
        required
        type="text"
        className="w-full bg-background border border-border px-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
        placeholder="Your name"
      />
    </div>

    <div className="space-y-2">
      <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        Email
      </label>
      <input
        name="email"
        required
        type="email"
        className="w-full bg-background border border-border px-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
        placeholder="you@company.com"
      />
    </div>
  </div>

  <div className="space-y-2">
    <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
      Project Type
    </label>

    <select
      name="type"
      className="w-full bg-background border border-border px-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
    >
      <option>Business Website</option>
      <option>eCommerce Store</option>
      <option>Landing Page</option>
      <option>UI/UX Redesign</option>
    </select>
  </div>

  <div className="space-y-2">
    <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
      Tell us about your project
    </label>

    <textarea
      name="message"
      required
      rows={5}
      className="w-full bg-background border border-border px-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary resize-none"
      placeholder="Goals, timeline, anything we should know..."
    />
  </div>

  <button
    type="submit"
    className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-display font-extrabold tracking-wide hover:brightness-110 transition-all"
  >
    Send Enquiry
  </button>
            </form>


          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4">
<img
  src={logo}
  alt="LT Dev Studio"
  className="h-8 w-auto"
/>
            <p className="text-white/50 max-w-xs text-sm">
              Websites that work for your business. Based in South Africa, operating 24/7.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 md:gap-16">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-6">
                Connect
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/27754875016" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="tel:0754875016" className="hover:text-primary transition-colors">
                    075 487 5016
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-6">
                Studio
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="text-white/50">South Africa</li>
                <li className="text-white/50 font-mono">OPEN_24HRS</li>
                <li className="text-white/50">5.0 ★★★★★ Google</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-[10px] font-mono text-white/20">
          © {new Date().getFullYear()} LT DEV STUDIO. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}
