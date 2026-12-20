import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone, MapPin, Mail, MessageCircle, Menu, X, Factory, BadgeIndianRupee,
  Sparkles, Palette, Truck, ShieldCheck, Star, ArrowRight, Instagram, Facebook, Youtube,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import catCotton from "@/assets/cat-cotton.jpg";
import catDesigner from "@/assets/cat-designer.jpg";
import catPrinted from "@/assets/cat-printed.jpg";
import catParty from "@/assets/cat-party.jpg";
import catEmbroidered from "@/assets/cat-embroidered.jpg";
import catNew from "@/assets/cat-new.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";

const PHONE = "9412208160";
const PHONE_DISPLAY = "+91 94122 08160";
const WHATSAPP_URL = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hello Raj Threads Emporiam, I'd like to know more about your wholesale collection."
)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raj Threads Emporiam — Premium Manufacturer & Wholesaler in India" },
      { name: "description", content: "Premium manufacturer and wholesaler of designer, cotton, printed, party wear and embroidered ladies suits. Trusted by retailers across India." },
      { property: "og:title", content: "Raj Threads Emporiam" },
      { property: "og:description", content: "Bringing elegance, quality & style to retailers across India." },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Home,
});

function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .9s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .9s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Home() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Collections />
      <WhyUs />
      <Stats />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    ["About", "#about"],
    ["Collections", "#collections"],
    ["Why Us", "#why"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ] as const;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-card shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
          <a href="#top" className="flex min-w-0 items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-maroon text-ivory font-display text-lg">RT</span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-none text-foreground">Raj Threads</span>
              <span className="block truncate text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Emporiam</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-10">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-sm tracking-wider uppercase text-foreground/80 hover:text-primary transition-colors relative group">
                {label}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-gradient-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-sm bg-gradient-maroon px-5 py-2.5 text-xs uppercase tracking-widest text-ivory shadow-soft hover:opacity-90 transition">
              <Phone className="h-3.5 w-3.5" /> Call
            </a>
          </nav>
          <button onClick={() => setOpen(v => !v)} className="lg:hidden p-2" aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden pb-6 animate-fade-up">
            <div className="flex flex-col gap-4">
              {links.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest text-foreground/80 hover:text-primary">
                  {label}
                </a>
              ))}
              <a href={`tel:${PHONE}`} className="inline-flex w-fit items-center gap-2 rounded-sm bg-gradient-maroon px-5 py-2.5 text-xs uppercase tracking-widest text-ivory">
                <Phone className="h-3.5 w-3.5" /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={hero}
        alt="Elegant model in royal maroon and gold embroidered designer ladies suit"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover object-center scale-105 animate-fade-in-slow"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ivory/80 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full pt-32 pb-20">
        <div className="max-w-2xl">
          <Reveal delay={100}>
            <div className="flex items-center gap-3 text-primary mb-6">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">Est. Heritage of Craft</span>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-foreground">
              Premium <em className="text-gold-gradient not-italic">Manufacturer</em> &amp; Wholesaler of <span className="italic text-primary">Ladies Suits</span>
            </h1>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-7 text-lg lg:text-xl text-foreground/75 max-w-xl leading-relaxed">
              Bringing elegance, quality &amp; style to retailers across India — crafted with timeless artistry, delivered at true wholesale value.
            </p>
          </Reveal>
          <Reveal delay={600}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#collections" className="group inline-flex items-center gap-3 bg-gradient-maroon text-ivory px-8 py-4 rounded-sm uppercase tracking-[0.25em] text-xs shadow-luxury hover:shadow-soft transition-all">
                View Collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-3 border border-primary/30 text-primary px-8 py-4 rounded-sm uppercase tracking-[0.25em] text-xs hover:bg-primary hover:text-ivory transition-all">
                Contact Us
              </a>
            </div>
          </Reveal>
          <Reveal delay={800}>
            <div className="mt-16 grid grid-cols-3 gap-6 max-w-md border-t border-primary/15 pt-6">
              {[["25+","Years"],["500+","Retailers"],["50K+","Pieces / mo"]].map(([n,l]) => (
                <div key={l}>
                  <div className="font-display text-2xl lg:text-3xl text-primary">{n}</div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float-slow">
        <div className="flex flex-col items-center gap-2 text-primary/60">
          <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
          <span className="block h-10 w-px bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Direct Manufacturer", "Pan India Supply", "Wholesale Prices", "Premium Fabrics", "Latest Designs", "Trusted Since Decades"];
  return (
    <div className="border-y border-primary/15 bg-gradient-maroon text-ivory overflow-hidden">
      <div className="flex gap-16 py-4 whitespace-nowrap animate-[shimmer_30s_linear_infinite]" style={{ animation: "marquee 28s linear infinite" }}>
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="text-xs uppercase tracking-[0.4em] flex items-center gap-16">
            {t} <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.333%) } }`}</style>
    </div>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="py-28 lg:py-40 bg-background relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal>
          <div className="relative">
            <img src={g3} alt="Premium ladies suit fabrics displayed" width={1024} height={1280} loading="lazy" className="rounded-sm shadow-luxury w-full object-cover aspect-[4/5]" />
            <div className="absolute -bottom-8 -right-4 lg:-right-12 glass-card rounded-sm p-6 max-w-[220px] shadow-soft">
              <div className="font-display text-4xl text-primary">25<span className="text-gold">+</span></div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Years of crafting elegance</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div>
            <div className="flex items-center gap-3 text-primary mb-5">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">About Raj Threads Emporiam</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight">
              A legacy of <em className="text-gold-gradient not-italic">craftsmanship</em>, delivered across India.
            </h2>
            <p className="mt-6 text-foreground/75 leading-relaxed">
              For more than two decades, Raj Threads Emporiam has been a trusted name in the Indian ethnic wear industry — designing, manufacturing and distributing ladies suits that blend traditional artistry with contemporary silhouettes.
            </p>
            <p className="mt-4 text-foreground/75 leading-relaxed">
              From our in-house production units to our pan-India wholesale network, every piece is built on three pillars: <span className="text-primary">premium fabrics</span>, <span className="text-primary">precision tailoring</span>, and <span className="text-primary">honest wholesale pricing</span>.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {[
                { icon: Factory, t: "In-house manufacturing", d: "End-to-end control" },
                { icon: ShieldCheck, t: "Quality assured", d: "Multi-step QC checks" },
                { icon: Truck, t: "Pan India supply", d: "Reliable dispatch" },
                { icon: BadgeIndianRupee, t: "True wholesale", d: "Direct from maker" },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="flex gap-4 p-5 rounded-sm bg-card border border-border/60">
                  <Icon className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <div>
                    <div className="text-sm font-medium">{t}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- COLLECTIONS ---------- */
function Collections() {
  const items = [
    { img: catCotton, title: "Cotton Suits", desc: "Breathable everyday elegance" },
    { img: catDesigner, title: "Designer Suits", desc: "Signature couture creations" },
    { img: catPrinted, title: "Printed Suits", desc: "Vivid artisan prints" },
    { img: catParty, title: "Party Wear Suits", desc: "Glamour for every occasion" },
    { img: catEmbroidered, title: "Embroidered Suits", desc: "Intricate zari craftsmanship" },
    { img: catNew, title: "New Arrivals", desc: "This season's debut" },
  ];
  return (
    <section id="collections" className="py-28 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-primary mb-5">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">The Collections</span>
              <span className="gold-divider" />
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight">
              Curated for the modern <em className="text-gold-gradient not-italic">woman</em>
            </h2>
            <p className="mt-5 text-foreground/70">
              Six signature ranges — each crafted to bring something distinct to your retail floor.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <a href="#contact" className="group block relative overflow-hidden rounded-sm bg-card shadow-soft hover:shadow-luxury transition-all duration-500">
                <div className="overflow-hidden aspect-[4/5]">
                  <img src={it.img} alt={it.title} width={1024} height={1280} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/85 via-maroon/20 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
                  <div className="text-[10px] uppercase tracking-[0.35em] text-gold-soft mb-2">Collection</div>
                  <h3 className="font-display text-2xl lg:text-3xl">{it.title}</h3>
                  <p className="text-sm text-ivory/80 mt-1">{it.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-soft border-b border-gold-soft/50 pb-1 group-hover:gap-3 transition-all">
                    Enquire <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="absolute top-5 right-5 glass-card rounded-full h-10 w-10 grid place-items-center">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  const items = [
    { icon: Factory, t: "Direct Manufacturer", d: "Own production units. No middlemen, no markups." },
    { icon: BadgeIndianRupee, t: "Wholesale Prices", d: "Genuine bulk pricing built for retailers." },
    { icon: Sparkles, t: "Premium Quality Fabrics", d: "Hand-picked materials, tested for finish & feel." },
    { icon: Palette, t: "Latest Designs", d: "Trend-led collections refreshed every season." },
    { icon: Truck, t: "Pan India Supply", d: "Reliable dispatch to every state in India." },
    { icon: ShieldCheck, t: "Trusted by Retailers", d: "Hundreds of long-standing wholesale partners." },
  ];
  return (
    <section id="why" className="py-28 lg:py-40 bg-gradient-maroon text-ivory relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: `url(${g2})`, backgroundSize: "cover" }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-gold-soft mb-5">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">Why Choose Us</span>
              <span className="gold-divider" />
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight">
              Built on <em className="text-gold-gradient not-italic">trust</em>, delivered with distinction.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="group h-full p-8 rounded-sm border border-gold/25 bg-ivory/[0.04] backdrop-blur-sm hover:bg-ivory/[0.08] transition-all duration-500">
                <div className="h-14 w-14 rounded-full bg-gradient-gold grid place-items-center text-maroon-deep mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-3 text-ivory/70 text-sm leading-relaxed">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  const stats = [
    ["25+", "Years of Heritage"],
    ["500+", "Retail Partners"],
    ["28", "States Served"],
    ["50,000+", "Pieces Monthly"],
  ];
  return (
    <section className="py-20 bg-background border-y border-primary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 80}>
            <div>
              <div className="font-display text-5xl lg:text-6xl text-gold-gradient">{n}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">{l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- GALLERY ---------- */
function Gallery() {
  const imgs = [
    { src: g1, alt: "Ivory and gold embroidered ladies suit in courtyard", span: "lg:row-span-2" },
    { src: g4, alt: "Royal maroon embroidered designer suit", span: "" },
    { src: g2, alt: "Close-up of gold zari embroidery on maroon silk", span: "" },
    { src: g5, alt: "Boutique display of premium ladies suits", span: "lg:col-span-2" },
    { src: g3, alt: "Stacked premium fabrics in cream and maroon", span: "" },
    { src: catEmbroidered, alt: "Intricate gold embroidery detail on ivory suit", span: "" },
  ];
  return (
    <section id="gallery" className="py-28 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 text-primary mb-5">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">The Gallery</span>
              <span className="gold-divider" />
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight">
              A glimpse of our <em className="text-gold-gradient not-italic">artistry</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 auto-rows-[220px] lg:auto-rows-[280px]">
          {imgs.map((im, i) => (
            <Reveal key={i} delay={i * 60} className={`${im.span} relative group overflow-hidden rounded-sm shadow-soft`}>
              <img src={im.src} alt={im.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const items = [
    { name: "Anita Sharma", role: "Boutique Owner, Jaipur", quote: "Raj Threads Emporiam has been our most reliable partner for over 8 years. The finish and consistency of their suits keeps our customers coming back." },
    { name: "Rakesh Verma", role: "Wholesaler, Surat", quote: "Genuine wholesale pricing and a design catalogue that's always fresh. Their party wear range is unmatched in this price segment." },
    { name: "Meera Iyer", role: "Retail Chain, Bengaluru", quote: "From cotton dailies to heavy embroidery — every piece arrives in pristine quality. A truly premium manufacturing partner." },
  ];
  return (
    <section className="py-28 lg:py-40 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 text-primary mb-5">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">Words from Retailers</span>
              <span className="gold-divider" />
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight">
              Trusted across <em className="text-gold-gradient not-italic">India</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((it, i) => (
            <Reveal key={it.name} delay={i * 120}>
              <div className="h-full p-8 lg:p-10 rounded-sm bg-card border border-border/60 shadow-soft hover:shadow-luxury transition-all duration-500 relative">
                <span className="absolute -top-5 left-8 font-display text-7xl text-gold leading-none">"</span>
                <div className="flex gap-1 text-gold mb-4">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="font-display text-xl lg:text-2xl leading-snug text-foreground/85 italic">
                  {it.quote}
                </p>
                <div className="mt-8 pt-6 border-t border-border/60">
                  <div className="text-sm font-medium text-primary">{it.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{it.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <section id="contact" className="py-28 lg:py-40 bg-gradient-maroon text-ivory relative overflow-hidden">
      <img src={g2} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-10" />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-gold-soft mb-5">
              <span className="gold-divider" />
              <span className="text-xs uppercase tracking-[0.4em]">Get in Touch</span>
              <span className="gold-divider" />
            </div>
            <h2 className="font-display text-4xl lg:text-6xl leading-tight">
              Begin a <em className="text-gold-gradient not-italic">wholesale</em> partnership with us
            </h2>
            <p className="mt-5 text-ivory/75">
              Speak directly to our team. We respond personally to every enquiry from retailers across India.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Reveal delay={100}>
            <a href={`tel:${PHONE}`} className="group block p-8 rounded-sm border border-gold/30 bg-ivory/[0.04] hover:bg-ivory/[0.08] transition-all">
              <Phone className="h-7 w-7 text-gold mb-5 group-hover:scale-110 transition-transform" />
              <div className="text-[10px] uppercase tracking-[0.35em] text-gold-soft">Call us</div>
              <div className="mt-2 font-display text-2xl">{PHONE_DISPLAY}</div>
              <div className="mt-3 text-xs uppercase tracking-widest text-ivory/60">Tap to dial</div>
            </a>
          </Reveal>
          <Reveal delay={200}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group block p-8 rounded-sm border border-gold/30 bg-ivory/[0.04] hover:bg-ivory/[0.08] transition-all">
              <MessageCircle className="h-7 w-7 text-gold mb-5 group-hover:scale-110 transition-transform" />
              <div className="text-[10px] uppercase tracking-[0.35em] text-gold-soft">WhatsApp</div>
              <div className="mt-2 font-display text-2xl">{PHONE_DISPLAY}</div>
              <div className="mt-3 text-xs uppercase tracking-widest text-ivory/60">Chat instantly</div>
            </a>
          </Reveal>
          <Reveal delay={300}>
            <div className="p-8 rounded-sm border border-gold/30 bg-ivory/[0.04]">
              <MapPin className="h-7 w-7 text-gold mb-5" />
              <div className="text-[10px] uppercase tracking-[0.35em] text-gold-soft">Visit</div>
              <div className="mt-2 font-display text-xl leading-snug">Raj Threads Emporiam<br/>Manufacturing &amp; Wholesale Unit, India</div>
              <div className="mt-3 text-xs uppercase tracking-widest text-ivory/60">Mon — Sat · 10am — 8pm</div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={400}>
          <div className="mt-14 text-center">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-3 bg-gradient-gold text-maroon-deep px-10 py-4 rounded-sm uppercase tracking-[0.3em] text-xs font-medium shadow-luxury hover:shadow-soft transition-all">
              <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-[oklch(0.16_0.02_25)] text-ivory pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-ivory/10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-maroon font-display text-xl">RT</span>
              <div>
                <div className="font-display text-2xl">Raj Threads</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/60">Emporiam</div>
              </div>
            </div>
            <p className="mt-6 text-sm text-ivory/65 max-w-md leading-relaxed">
              India's trusted manufacturer and wholesaler of premium ladies suits. Crafting elegance for retailers across the country since over two decades.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="h-10 w-10 grid place-items-center rounded-full border border-ivory/20 hover:border-gold hover:text-gold transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-gold-soft mb-5">Quick Links</div>
            <ul className="space-y-3 text-sm text-ivory/70">
              {[["About","#about"],["Collections","#collections"],["Why Us","#why"],["Gallery","#gallery"],["Contact","#contact"]].map(([l,h]) => (
                <li key={h}><a href={h} className="hover:text-gold transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-gold-soft mb-5">Contact</div>
            <ul className="space-y-4 text-sm text-ivory/70">
              <li><a href={`tel:${PHONE}`} className="flex items-start gap-3 hover:text-gold transition-colors"><Phone className="h-4 w-4 mt-0.5 shrink-0" /><span>{PHONE_DISPLAY}</span></a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold transition-colors"><MessageCircle className="h-4 w-4 mt-0.5 shrink-0" /><span>WhatsApp Chat</span></a></li>
              <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 shrink-0" /><span>info@rastogiladiessuits.in</span></li>
              <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /><span>Manufacturing &amp; Wholesale Unit, India</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <div>© {new Date().getFullYear()} Raj Threads Emporiam. All rights reserved.</div>
          <div className="uppercase tracking-[0.3em] text-[10px]">Crafted with elegance</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- FLOATING WHATSAPP ---------- */
function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
      <span className="relative grid h-14 w-14 lg:h-16 lg:w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-luxury hover:scale-110 transition-transform">
        <svg viewBox="0 0 24 24" className="h-7 w-7 lg:h-8 lg:w-8 fill-current" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </span>
    </a>
  );
}
