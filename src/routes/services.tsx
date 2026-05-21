import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "../assets/mark-lt.svg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Website Packages & Pricing — LT Dev Studio" },
      {
        name: "description",
        content:
          "Clear website pricing for South African businesses. Starter, Basic, Standard, and Premium packages — plus hosting, SEO, maintenance, and logo design add-ons.",
      },
      { property: "og:title", content: "Website Packages & Pricing — LT Dev Studio" },
      {
        property: "og:description",
        content:
          "Transparent pricing and fast delivery. Choose a package designed to bring in the right enquiries.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const packages = [
  {
    n: "01",
    name: "Starter Package",
    price: "R1,500 – R2,500",
    blurb: "Perfect if you need a simple online presence quickly.",
    features: [
      "1-page landing page",
      "Mobile-friendly design",
      "WhatsApp or contact button",
      "Basic branding and layout",
      "Fast delivery",
    ],
  },
  {
    n: "02",
    name: "Basic Package",
    price: "R3,000 – R5,000",
    blurb: "A professional website to help your business stand out and get more enquiries.",
    features: [
      "3–5 pages",
      "Mobile-responsive design",
      "Contact form",
      "Basic SEO setup",
      "Google Analytics setup",
      "Deployment",
    ],
  },
  {
    n: "03",
    name: "Standard Package",
    price: "R6,000 – R10,000",
    blurb: "Best for businesses that want more functionality and control.",
    features: [
      "Up to 8 pages",
      "Custom design tailored to your brand",
      "Admin panel or content management",
      "Product catalogue or simple e-commerce setup",
      "Automated forms",
      "Performance optimization",
    ],
    featured: true,
  },
  {
    n: "04",
    name: "Premium Package",
    price: "From R10,500",
    blurb: "Advanced solutions for custom systems or full e-commerce.",
    features: [
      "User accounts and login systems",
      "Online payments integration",
      "Dashboards and reporting",
      "Advanced backend functionality",
      "API integrations",
      "Full testing and staging environment",
    ],
  },
];

const addons = [
  { t: "Hosting & Domain Setup", p: "R3,600 / year" },
  { t: "Monthly Maintenance", p: "R1,000 – R2,000 / month" },
  { t: "Advanced SEO Setup", p: "R1,500 – R3,000" },
  { t: "Content Upload & Images", p: "R800 – R2,000" },
  { t: "Bug Fixes", p: "Free for 30 days, then R600 / hour" },
  { t: "Logo Design", p: "R800 – R1,500" },
];

function ServicesPage() {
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
            <Link to="/services" className="text-primary font-bold">Services</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">Work</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/" hash="contact" className="hover:text-primary transition-colors">Get Quote</Link>
          </div>
          <a href="tel:0754875016" className="md:hidden text-primary font-mono text-sm">Call</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative pt-20 md:pt-28 pb-20 md:pb-24 overflow-hidden border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-mono mb-6 animate-reveal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              WEBSITE PACKAGES • TRANSPARENT PRICING
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[0.95] mb-8 animate-reveal [animation-delay:100ms] text-balance">
              A website that clearly presents your business and brings in the <span className="text-primary">right enquiries</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[55ch] mb-10 animate-reveal [animation-delay:200ms] text-pretty">
              Clear pricing, fast delivery, and websites designed to turn visitors into enquiries.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4 animate-reveal [animation-delay:300ms]">
              <Link
                to="/"
                hash="contact"
                className="bg-foreground text-background px-6 md:px-8 py-3 md:py-4 rounded-full font-display font-extrabold hover:bg-primary transition-all duration-300"
              >
                Get a Quote
              </Link>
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
      </header>

      {/* Packages */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4">
                01 / Website packages
              </h2>
              <p className="text-2xl md:text-3xl font-display font-extrabold tracking-tight max-w-2xl">
                Choose a starting point. Everything is tailored to your business.
              </p>
            </div>
            <div className="hidden md:block h-px flex-1 ml-8 bg-border animate-line"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {packages.map((p) => (
              <article
                key={p.n}
                className={`bg-background p-8 flex flex-col transition-colors ${p.featured ? "bg-primary/5 lg:scale-[1.02] lg:-my-2 lg:shadow-xl relative z-10" : "hover:bg-primary/5"}`}
              >
                <div className="flex items-center justify-between mb-12">
                  <div className="font-mono text-primary text-sm">[{p.n}]</div>
                  {p.featured && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-display font-extrabold mb-2">{p.name}</h3>
                <div className="text-xl font-display font-extrabold text-primary mb-4">{p.price}</div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">{p.blurb}</p>
                <ul className="space-y-3 mb-10 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <span className="font-mono text-primary mt-0.5">+</span>
                      <span className="text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/"
                  hash="contact"
                  className={`block text-center px-6 py-3 rounded-full font-display font-extrabold text-sm transition-all ${p.featured ? "bg-primary text-primary-foreground hover:brightness-110" : "border border-border hover:border-foreground"}`}
                >
                  Request this package
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-24 bg-foreground text-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] opacity-50 mb-6">
              02 / Add-ons
            </h2>
            <p className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-tight text-balance">
              Optional services to support your website beyond launch.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {addons.map((a, i) => (
              <div key={a.t} className="bg-foreground p-8 hover:bg-primary/10 transition-colors">
                <div className="font-mono text-primary text-xs mb-8">[{String(i + 1).padStart(2, "0")}]</div>
                <h3 className="text-xl font-display font-extrabold mb-3">{a.t}</h3>
                <p className="text-primary font-mono text-sm">{a.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground mb-6">
            03 / Let's build your website
          </h2>
          <p className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-10 text-balance">
            Tell us what you need and we'll guide you to the <span className="text-primary">best option</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <Link
              to="/"
              hash="contact"
              className="bg-foreground text-background px-8 py-4 rounded-full font-display font-extrabold hover:bg-primary transition-all"
            >
              Start a Project
            </Link>
            <a
              href="tel:0754875016"
              className="border border-border px-8 py-4 rounded-full font-display font-extrabold hover:border-foreground transition-all"
            >
              Call 075 487 5016
            </a>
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
