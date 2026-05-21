import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "../assets/mark-lt.svg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — LT Dev Studio" },
      {
        name: "description",
        content:
          "LT Dev Studio is an independent South African web design studio focused on helping businesses build credibility, communicate clearly, and turn visitors into enquiries.",
      },
      { property: "og:title", content: "About — LT Dev Studio" },
      {
        property: "og:description",
        content:
          "Built to help businesses turn their websites into real growth tools. Led by LaOne, focused on clean, fast, modern websites.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const principles = [
  {
    n: "01",
    t: "Performance first",
    d: "Fast-loading websites that work smoothly on every device — built for real-world conditions, not just demos.",
  },
  {
    n: "02",
    t: "Clarity over complexity",
    d: "Simple, clear layouts that guide users to the next step instead of overwhelming them with noise.",
  },
  {
    n: "03",
    t: "Built for results",
    d: "Every decision is made to help your business get more enquiries, more trust, and more clients.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/20">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
<Link to="/" className="flex items-center">
  <img
    src={logo}
    alt="LT Dev Studio"
    className="h-10 w-auto"
  />
</Link>
          <div className="hidden md:flex gap-8 text-sm font-mono uppercase tracking-widest">
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">Work</Link>
            <Link to="/about" className="text-primary font-bold">About</Link>
            <Link to="/" hash="contact" className="hover:text-primary transition-colors">Get Quote</Link>
          </div>
          <a href="tel:0754875016" className="md:hidden text-primary font-mono text-sm">Call</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative pt-20 md:pt-28 pb-24 md:pb-32 overflow-hidden border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-mono mb-6 animate-reveal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              ABOUT THE STUDIO • SOUTH AFRICA
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[0.95] mb-8 animate-reveal [animation-delay:100ms] text-balance">
              Built to help businesses turn their websites into real <span className="text-primary">growth tools</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[60ch] animate-reveal [animation-delay:200ms] text-pretty">
              LT Dev Studio creates websites that don't just look good — they help businesses
              communicate clearly, build credibility, and turn visitors into real enquiries.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 opacity-[0.06] pointer-events-none">
          <div className="font-mono text-[20vw] font-extrabold tracking-tighter leading-none select-none text-foreground">
            LT
          </div>
        </div>
      </header>

      {/* About */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">
              01 / About LT Dev Studio
            </h2>
            <div className="h-px flex-1 mx-8 bg-border animate-line"></div>
          </div>

          <div className="grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-7 space-y-6 text-lg leading-relaxed text-foreground/85">
              <p>
                LT Dev Studio is an independent web design studio focused on helping
                South African businesses build a stronger online presence.
              </p>
              <p>
                The goal is simple — create websites that make your business look professional,
                communicate clearly, and help people take action.
              </p>
              <p className="text-muted-foreground">
                Every project is designed with performance, clarity, and real-world business use
                in mind — not just visuals.
              </p>
            </div>
            <aside className="md:col-span-5 bg-card border border-border rounded-2xl p-8 md:p-10 self-start">
              <div className="font-mono text-primary text-xs uppercase tracking-widest mb-6">
                [ Studio profile ]
              </div>
              <dl className="space-y-5 text-sm">
                <div className="flex justify-between border-b border-border pb-4">
                  <dt className="text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Founded</dt>
                  <dd className="font-display font-extrabold">South Africa</dd>
                </div>
                <div className="flex justify-between border-b border-border pb-4">
                  <dt className="text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Focus</dt>
                  <dd className="font-display font-extrabold">Web design & dev</dd>
                </div>
                <div className="flex justify-between border-b border-border pb-4">
                  <dt className="text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Rating</dt>
                  <dd className="font-display font-extrabold text-primary">5.0 ★★★★★</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Hours</dt>
                  <dd className="font-display font-extrabold">Open 24/7</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24 bg-foreground text-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] opacity-50 mb-6">
              02 / Who's behind it
            </h2>
            <p className="text-3xl md:text-5xl font-display font-extrabold tracking-tight leading-tight text-balance">
              The studio is led by <span className="text-primary">LaOne</span> — a developer focused on
              clean, modern websites that are fast, responsive, and easy to use.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            <div className="bg-foreground p-8 md:col-span-2">
              <div className="font-mono text-primary text-xs mb-8">[ Approach ]</div>
              <p className="text-lg leading-relaxed text-white/80">
                Instead of overcomplicating things, the focus is on practical solutions that
                actually help businesses grow — websites engineered for clarity, speed, and
                real enquiries, not vanity metrics.
              </p>
            </div>
            <div className="bg-foreground p-8">
              <div className="font-mono text-primary text-xs mb-8">[ Founder ]</div>
              <div className="font-display font-extrabold text-2xl mb-2">LaOne</div>
              <p className="text-white/60 text-sm">Developer & studio lead</p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">
              03 / How we work
            </h2>
            <div className="h-px flex-1 mx-8 bg-border animate-line"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
            {principles.map((p) => (
              <div key={p.n} className="bg-background p-8 hover:bg-primary/5 transition-colors">
                <div className="font-mono text-primary mb-12">[{p.n}]</div>
                <h3 className="text-2xl font-display font-extrabold mb-4">{p.t}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground mb-6">
            04 / Want to work together?
          </h2>
          <p className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-10 text-balance">
            If you need a website that actually <span className="text-primary">supports your business</span>, let's talk.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <Link
              to="/"
              hash="contact"
              className="bg-foreground text-background px-8 py-4 rounded-full font-display font-extrabold hover:bg-primary transition-all"
            >
              Start a Project
            </Link>
            <Link
              to="/services"
              className="border border-border px-8 py-4 rounded-full font-display font-extrabold hover:border-foreground transition-all"
            >
              View Packages
            </Link>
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
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-6">Connect</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="https://wa.me/27754875016" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">WhatsApp</a></li>
                <li><a href="tel:0754875016" className="hover:text-primary transition-colors">075 487 5016</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-6">Studio</h4>
              <ul className="space-y-3 text-sm">
                <li className="text-white/50">South Africa</li>
                <li className="text-white/50 font-mono">OPEN_24HRS</li>
                <li className="text-white/50">5.0 ★★★★★ Google</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
