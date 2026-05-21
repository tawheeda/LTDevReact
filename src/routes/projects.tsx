import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "../assets/mark-lt.svg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Selected Work — LT Dev Studio" },
      {
        name: "description",
        content:
          "Selected client websites by LT Dev Studio — responsive builds for engineering, creative, IT, and service-based businesses across South Africa.",
      },
      { property: "og:title", content: "Selected Work — LT Dev Studio" },
      {
        property: "og:description",
        content:
          "Responsive, lead-focused websites built for clarity, credibility, and performance.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const pillars = [
  { t: "Fast performance", d: "Built to load smoothly on mobile and desktop." },
  { t: "Business credibility", d: "Clear layouts that make brands look professional." },
  { t: "Lead-focused structure", d: "Designed to guide visitors toward enquiry." },
];

const projects = [
  {
    n: "01",
    name: "Mshengu Hanson",
    sector: "Engineering services",
    desc: "Engineering services website built to communicate capability, trust, and a clear service offering.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "https://ltdevstudio.co.za/mshengu.png",
    live: "https://mshengu-hanson.co.za/",
    github: "https://github.com/tawheeda/mshengu_hanson",
  },
  {
    n: "02",
    name: "Captured Production",
    sector: "Creative portfolio",
    desc: "Creative portfolio website with visual storytelling, strong presentation, and focused lead generation.",
    stack: ["HTML", "CSS", "JavaScript", "AOS"],
    image: "https://ltdevstudio.co.za/captured_resized.jpg",
    live: "https://capturedprod.co.za/",
    github: "https://github.com/tawheeda/captured_production",
  },
  {
    n: "03",
    name: "InfoTech Managed Solutions",
    sector: "Corporate IT",
    desc: "Corporate website structured to present multiple sectors clearly while keeping the experience polished and usable.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "https://ltdevstudio.co.za/itms.png",
    live: "https://infotechms.co.za/",
    github: "https://github.com/tawheeda/itechms",
  },
  {
    n: "04",
    name: "Mpilo Nde Projects",
    sector: "Service-based business",
    desc: "Service-based business website built to present offerings clearly, strengthen credibility, and make it easier for visitors to get in touch.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "https://ltdevstudio.co.za/logo.jpeg",
    live: "https://mpilondeprojects.co.za/",
    github: "https://github.com/tawheeda/mpilonde",
  },
];

function ProjectsPage() {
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
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/projects" className="text-primary font-bold">Work</Link>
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
              SELECTED CLIENT WORK
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[0.95] mb-8 animate-reveal [animation-delay:100ms] text-balance">
              Websites built to help businesses stand out and attract the <span className="text-primary">right enquiries</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[60ch] animate-reveal [animation-delay:200ms] text-pretty">
              A selection of responsive websites created for engineering, creative, IT, and
              service-based businesses. Each build focuses on clarity, performance, credibility,
              and helping visitors take action.
            </p>
          </div>
        </div>
      </header>

      {/* Pillars */}
      <section className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-px bg-border border border-border">
          {pillars.map((p, i) => (
            <div key={p.t} className="bg-background p-8">
              <div className="font-mono text-primary text-xs mb-6">[0{i + 1}]</div>
              <h3 className="text-xl font-display font-extrabold mb-3">{p.t}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4">
                01 / Selected work
              </h2>
              <p className="text-2xl md:text-3xl font-display font-extrabold tracking-tight max-w-2xl">
                Recent website builds focused on clean design, responsive structure, and business trust.
              </p>
            </div>
            <div className="hidden md:block h-px flex-1 ml-8 bg-border animate-line"></div>
          </div>

          <div className="space-y-20">
            {projects.map((p, i) => (
              <article
                key={p.n}
                className={`grid md:grid-cols-12 gap-8 md:gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}
              >
                <div className="md:col-span-7 [direction:ltr]">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="group block relative overflow-hidden rounded-2xl border border-border bg-card aspect-[16/10]"
                  >
                    <img
                      src={p.image}
                      alt={`Screenshot of ${p.name} website`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest bg-background/80 backdrop-blur text-foreground px-3 py-1 rounded-full">
                      {p.n} / {p.sector}
                    </span>
                  </a>
                </div>
                <div className="md:col-span-5 [direction:ltr] space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] uppercase tracking-widest border border-border px-2.5 py-1 rounded-full text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-balance">
                    {p.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{p.desc}</p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-foreground text-background px-6 py-3 rounded-full font-display font-extrabold text-sm hover:bg-primary transition-all"
                    >
                      Live Site →
                    </a>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-border px-6 py-3 rounded-full font-display font-extrabold text-sm hover:border-foreground transition-all"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 border-t border-border bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-mono uppercase tracking-[0.3em] opacity-50 mb-6">
            02 / Need a website like these?
          </h2>
          <p className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-10 text-balance">
            Whether it's a business site, portfolio, or service platform — let's build something <span className="text-primary">professional and lead-ready</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <Link
              to="/"
              hash="contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-display font-extrabold hover:brightness-110 transition-all"
            >
              Start a Project
            </Link>
            <Link
              to="/services"
              className="border border-white/20 px-8 py-4 rounded-full font-display font-extrabold hover:border-white transition-all"
            >
              View Services & Pricing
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
