import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, Building2, HardHat, Factory, Cog, Wrench, Zap,
  Shield, Award, Clock, Users, CheckCircle2, Phone, Mail, MapPin,
  Linkedin, Facebook, Twitter,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";

export const Route = createFileRoute("/")({ component: Landing });

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s ease-out ${delay}ms, transform 0.8s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

function Landing() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "bg-white/90 backdrop-blur border-b border-border" : "bg-transparent"}`}>
        <div className="container-x flex h-18 items-center justify-between py-4">
          <a href="#top" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-[var(--navy)] grid place-items-center text-white font-display font-bold">M</div>
            <div className="leading-tight">
              <div className={`font-display font-bold ${scrolled ? "text-[var(--navy-deep)]" : "text-white"}`}>Mane Deshmukh</div>
              <div className={`text-[10px] uppercase tracking-widest ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>Engineering Group</div>
            </div>
          </a>
          <a href="#contact" className="inline-flex items-center gap-1 rounded-full bg-[var(--navy)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--navy-deep)] transition-colors">
            Get in Touch <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
        <img src={hero} alt="Engineering construction site" width={1920} height={1080}
             className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--navy-deep)]/90 via-[var(--navy-deep)]/70 to-[var(--navy)]/60" />
        <div className="container-x relative z-10 py-32">
          <div className="max-w-3xl text-white fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-widest backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Engineering · Construction · Industrial Projects
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05]">
              Building the infrastructure that <span className="text-white/80">powers progress.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Mane Deshmukh Group is a diversified engineering and construction house delivering turnkey solutions for sugar, power, process and civil infrastructure across India — with over four decades of trusted execution.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--navy-deep)] hover:bg-white/90 transition-colors shadow-lg">
                View Projects <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                Contact Us
              </a>
            </div>
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg border-t border-white/20 pt-8">
              {[
                { k: "40+", v: "Years Experience" },
                { k: "250+", v: "Projects Delivered" },
                { k: "18", v: "States Served" },
              ].map(s => (
                <div key={s.v}>
                  <div className="text-3xl sm:text-4xl font-display font-bold">{s.k}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-white/70">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div>
              <SectionEyebrow>About Us</SectionEyebrow>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-[var(--navy-deep)]">
                Four decades of engineering integrity.
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Founded in 1982, Mane Deshmukh Group has grown into one of Maharashtra's most respected engineering and construction organisations. From sugar factories and cogeneration plants to educational institutions and modern civil infrastructure, we build with precision, integrity and long-term vision.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our companies include Jaihind Sugar Factory and Minerva College — a testament to a philosophy that connects industry, education and community development.
              </p>
              <div className="mt-10 grid sm:grid-cols-2 gap-6">
                <ValueCard title="Our Mission" body="To deliver engineering excellence that empowers industries, communities and generations to come." />
                <ValueCard title="Our Values" body="Integrity, safety, precision, and lasting partnerships built on delivered promises." />
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <img src={p2} alt="Fabrication workshop" width={1024} height={768} loading="lazy"
                   className="rounded-3xl shadow-[var(--shadow-elevated)] object-cover aspect-[4/5] w-full" />
              <div className="absolute -bottom-8 -left-8 hidden sm:block rounded-2xl bg-[var(--navy-deep)] text-white p-6 shadow-[var(--shadow-elevated)] max-w-xs">
                <div className="text-5xl font-display font-extrabold">1982</div>
                <div className="mt-1 text-sm text-white/75">The year we started engineering trust, one project at a time.</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 bg-[var(--navy-soft)]">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <SectionEyebrow>Services</SectionEyebrow>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-[var(--navy-deep)]">
                End-to-end engineering, from concept to commissioning.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                We provide integrated design, fabrication, erection and project management services tailored to heavy industry and modern infrastructure.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <ServiceCard {...s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-28">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <SectionEyebrow>Projects</SectionEyebrow>
                <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-[var(--navy-deep)]">
                  Delivered with precision. Built to endure.
                </h2>
              </div>
              <a href="#contact" className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--navy)] hover:text-[var(--navy-deep)]">
                Discuss your project <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <ProjectCard {...p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="py-28 bg-[var(--navy-deep)] text-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <SectionEyebrow light>Why Choose Us</SectionEyebrow>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
                Trusted by industry leaders for what matters most.
              </h2>
            </div>
          </Reveal>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors">
                  <w.icon className="h-8 w-8 text-white" />
                  <h3 className="mt-6 text-lg font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28">
        <div className="container-x grid lg:grid-cols-2 gap-14">
          <Reveal>
            <div>
              <SectionEyebrow>Contact</SectionEyebrow>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-[var(--navy-deep)]">
                Let's build what's next, together.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground max-w-lg">
                Share the outline of your project — our engineering team responds within one business day.
              </p>

              <div className="mt-10 space-y-6">
                <ContactRow icon={MapPin} label="Head Office"
                  value="Mane Deshmukh Bhavan, Ichalkaranji, Maharashtra, India" />
                <ContactRow icon={Phone} label="Phone" value="+91 230 000 0000" />
                <ContactRow icon={Mail} label="Email" value="contact@manedeshmukh.com" />
              </div>

            </div>
          </Reveal>

          <Reveal delay={100}>
            <form
              onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch shortly."); }}
              className="rounded-3xl bg-[var(--navy-soft)] p-8 sm:p-10 border border-border shadow-[var(--shadow-card)]"
            >
              <h3 className="text-2xl font-bold text-[var(--navy-deep)]">Send an inquiry</h3>
              <div className="mt-8 grid gap-5">
                <Field label="Full name" name="name" required />
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" type="tel" />
                </div>
                <Field label="Company" name="company" />
                <Field label="Project details" name="message" textarea required />
                <button type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3.5 font-semibold text-white hover:bg-[var(--navy-deep)] transition-colors">
                  Send Inquiry <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--navy-deep)] text-white pt-20 pb-8">
        <div className="container-x grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-white grid place-items-center text-[var(--navy-deep)] font-display font-bold">M</div>
              <div className="font-display text-lg font-bold">Mane Deshmukh Group</div>
            </div>
            <p className="mt-5 max-w-md text-sm text-white/70 leading-relaxed">
              Engineering, construction and industrial project solutions delivered with precision and integrity since 1982. Jaihind Sugar Factory · Minerva College.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Facebook, Twitter].map((I, i) => (
                <a key={i} href="#" aria-label="social"
                   className="h-10 w-10 grid place-items-center rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="Company" links={nav} />
          <FooterCol title="Group" links={[
            { label: "Jaihind Sugar Factory", href: "https://jaihindsugar.com/" },
            { label: "Minerva College", href: "https://minerva.ind.in/" },
          ]} />
        </div>
        <div className="container-x mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-4 justify-between text-xs text-white/60">
          <div>© {new Date().getFullYear()} Mane Deshmukh Group. All rights reserved.</div>
          <div>Designed and built for the engineers of tomorrow.</div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- pieces ---------- */

function SectionEyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-white/70" : "text-[var(--navy)]"}`}>
      <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-[var(--navy)]"}`} />
      {children}
    </div>
  );
}

function ValueCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border p-6 bg-white shadow-[var(--shadow-card)]">
      <div className="font-display font-bold text-[var(--navy-deep)]">{title}</div>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

function ServiceCard({ icon: Icon, title, body }: { icon: any; title: string; body: string }) {
  return (
    <div className="group h-full rounded-2xl bg-white border border-border p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300">
      <div className="h-12 w-12 rounded-xl bg-[var(--navy-soft)] grid place-items-center text-[var(--navy)] group-hover:bg-[var(--navy)] group-hover:text-white transition-colors">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-6 text-lg font-bold text-[var(--navy-deep)]">{title}</h3>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

function ProjectCard({ img, title, tag }: { img: string; title: string; tag: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={img} alt={title} width={1024} height={768} loading="lazy"
             className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-[var(--navy)]">{tag}</div>
        <h3 className="mt-2 font-display font-bold text-lg text-[var(--navy-deep)]">{title}</h3>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex gap-4">
      <div className="h-11 w-11 shrink-0 rounded-xl bg-[var(--navy-soft)] grid place-items-center text-[var(--navy)]">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="mt-1 font-medium text-[var(--navy-deep)] break-words">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", textarea, required }:
  { label: string; name: string; type?: string; textarea?: boolean; required?: boolean }) {
  const cls = "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-[var(--navy)] focus:ring-2 focus:ring-[var(--navy)]/15 transition";
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}{required && " *"}</span>
      <div className="mt-2">
        {textarea
          ? <textarea name={name} required={required} rows={4} className={cls} />
          : <input name={name} type={type} required={required} className={cls} />}
      </div>
    </label>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="font-display font-bold">{title}</div>
      <ul className="mt-5 space-y-3 text-sm text-white/70">
        {links.map(l => (
          <li key={l.href}><a href={l.href} className="hover:text-white transition-colors">{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- data ---------- */

const services = [
  { icon: Factory, title: "Sugar & Distillery Plants", body: "Turnkey design, fabrication and erection of complete sugar, ethanol and cogeneration plants." },
  { icon: Zap, title: "Power & Cogeneration", body: "Boiler islands, TG sets and balance-of-plant execution for thermal and biomass power projects." },
  { icon: Cog, title: "Process Equipment", body: "Pressure vessels, evaporators, heat exchangers and columns fabricated to international codes." },
  { icon: HardHat, title: "Civil & Structural", body: "Industrial civil works, structural steel and modern architectural construction across sectors." },
  { icon: Wrench, title: "Erection & Commissioning", body: "Mechanical erection, piping and commissioning support delivered by experienced field teams." },
  { icon: Building2, title: "EPC & Project Management", body: "Single-window EPC delivery with disciplined engineering, procurement and construction management." },
];

const projects = [
  { img: p1, title: "Integrated Industrial Facility", tag: "Civil · EPC" },
  { img: p2, title: "Structural Steel Fabrication", tag: "Fabrication" },
  { img: p3, title: "Sugar Processing Plant", tag: "Process" },
  { img: p4, title: "Commercial Building", tag: "Construction" },
  { img: p5, title: "Cogeneration Power Plant", tag: "Power" },
  { img: p6, title: "Water Treatment Infrastructure", tag: "Utilities" },
];

const whyUs = [
  { icon: Award, title: "Quality", body: "ISO-aligned processes and multi-stage inspection at every phase of delivery." },
  { icon: Users, title: "Experience", body: "40+ years and 250+ projects across sugar, power and infrastructure." },
  { icon: Clock, title: "Timely Delivery", body: "Disciplined project controls that keep milestones and cash-flows on plan." },
  { icon: Shield, title: "Safety", body: "Zero-harm mindset with rigorous HSE systems on every site." },
  { icon: CheckCircle2, title: "Client Satisfaction", body: "Long-standing client relationships and repeat mandates across decades." },
];
