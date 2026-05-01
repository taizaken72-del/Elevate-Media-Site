import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Smartphone, PhoneOff, TrendingDown, Wrench, Clock, Globe, Phone, Star, Mail, ExternalLink, Droplets, Leaf, Car, Dumbbell } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingWhatsapp from "@/components/floating-whatsapp";
import ContactForm from "@/components/contact-form";

export default function Home() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col w-full font-sans bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative pt-36 pb-28 md:pt-56 md:pb-40 px-6 flex items-center justify-center overflow-hidden min-h-screen"
        style={{ background: "linear-gradient(160deg, #0f172a 0%, #0c1740 60%, #0f172a 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative w-full max-w-5xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-400 font-semibold tracking-widest text-sm uppercase mb-8"
          >
            Elevate Media Co.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-extrabold tracking-tight leading-[1.05] mb-8"
          >
            <span className="block text-5xl md:text-7xl lg:text-8xl text-white">
              Websites That Get Local
            </span>
            <span className="block text-5xl md:text-7xl lg:text-8xl text-blue-400">
              Businesses More Calls
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Built for plumbers, landscapers, and service businesses that want more customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center gap-4 mb-8"
          >
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-2xl shadow-blue-900/60 transition-all active:scale-95 text-xl"
            >
              Book a Free 10-Minute Demo
            </button>
            <button
              onClick={scrollToPricing}
              className="text-slate-500 hover:text-slate-300 text-sm font-medium underline underline-offset-4 transition-colors"
            >
              See pricing →
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-500 text-sm"
          >
            <span>✓ Built for 10+ local service businesses</span>
            <span className="hidden sm:inline">·</span>
            <span>✓ Free preview in 24–48 hrs</span>
            <span className="hidden sm:inline">·</span>
            <span>✓ No upfront payment</span>
          </motion.div>
        </div>
      </section>

      {/* ── Zero Risk Guarantee ── */}
      <section className="py-24 px-6 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary font-bold text-sm px-5 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
              Zero Risk Guarantee
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              We build your website first.<br />
              <span className="text-primary">You don't pay a penny until you love it.</span>
            </h2>

            <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              No upfront cost. No contract. No risk. We design your full site, show it to you, and you only pay if you're happy with what you see. After that, we manage everything for just <span className="font-bold text-slate-700">$40/month</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2">
              {[
                { text: "We design your site completely for free" },
                { text: "You review it before committing to anything" },
                { text: "Pay only when you're 100% satisfied" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={scrollToContact}
                className="px-10 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg transition-all active:scale-95 text-lg"
              >
                Book a Free 10-Minute Demo →
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── What We Do ── */}
      <section className="py-24 px-6 bg-slate-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              What we do — and why it works
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Most local service businesses have outdated websites that lose them jobs every day. We fix that.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "We build a professional website",
                desc: "Clean, modern design tailored to your service business — not a generic template. Mobile-first, fast-loading, and built to look great on any device.",
              },
              {
                step: "02",
                title: "We make it easy to contact you",
                desc: "Click-to-call buttons, contact forms, and WhatsApp links placed right where customers look. The goal: turn every visitor into a call, message, or job.",
              },
              {
                step: "03",
                title: "We maintain everything monthly",
                desc: "Hosting, security, updates, and small edits are all handled for you every month — so you stay focused on running your business.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm"
              >
                <div className="text-5xl font-black text-primary/15 mb-4 leading-none">{item.step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Urgency / Problem ── */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 font-bold text-sm px-5 py-2 rounded-full mb-8">
              <TrendingDown className="w-4 h-4" />
              The Problem
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
              Most local businesses lose customers<br className="hidden md:block" /> every day without knowing it.
            </h2>
            <p className="text-slate-300 text-xl max-w-3xl mx-auto leading-relaxed">
              Most local businesses lose customers because they don't have a proper website — or their current one isn't converting visitors into calls.{" "}
              <span className="text-white font-bold">I fix that.</span>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {[
              {
                icon: <Smartphone className="w-7 h-7 text-red-400" />,
                title: "Looks broken on phones",
                desc: "Over 70% of your customers search on their phone. If your site is hard to use, they're calling your competitor.",
              },
              {
                icon: <PhoneOff className="w-7 h-7 text-red-400" />,
                title: "No easy way to call or quote",
                desc: "If a customer has to hunt for your number, they won't. They'll leave and never come back.",
              },
              {
                icon: <TrendingDown className="w-7 h-7 text-red-400" />,
                title: "Looks unprofessional",
                desc: "A bad website tells customers you might do bad work. First impressions decide if they call you — or someone else.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-7"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={scrollToContact}
              className="px-10 py-4 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-lg shadow-xl transition-all active:scale-95 text-lg"
            >
              Book a Free 10-Minute Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── Recent Work ── */}
      <section className="py-24 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Recent Work</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              See the kind of websites we build. Clean, fast, and built to get your phone ringing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                label: "Plumbing Website Demo",
                tagline: "Designed to increase calls and bookings",
                badge: "Demo",
                badgeColor: "bg-blue-500",
                href: "/demo/plumbing",
                accentFrom: "#1e3a8a",
                accentTo: "#1d4ed8",
                icon: <Wrench className="w-10 h-10 text-white/80" />,
                lines: ["Emergency Plumbing Services", "Available 24/7 · Serving LA County", "📞 Get a Free Quote"],
              },
              {
                label: "Pressure Washing Website Demo",
                tagline: "Designed to increase calls and bookings",
                badge: "Live Site",
                badgeColor: "bg-green-500",
                href: "https://shinebroscr.info",
                accentFrom: "#0c4a6e",
                accentTo: "#0284c7",
                icon: <Droplets className="w-10 h-10 text-white/80" />,
                lines: ["Professional Pressure Washing", "Residential & Commercial", "📞 Book Your Service Today"],
              },
              {
                label: "Landscaping Website Demo",
                tagline: "Designed to increase calls and bookings",
                badge: "Coming Soon",
                badgeColor: "bg-slate-400",
                href: null,
                accentFrom: "#14532d",
                accentTo: "#16a34a",
                icon: <Leaf className="w-10 h-10 text-white/80" />,
                lines: ["Premium Lawn & Landscaping", "Free Estimates · Licensed & Insured", "📞 Call for a Quote"],
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                {/* Browser chrome bar */}
                <div className="bg-slate-100 border-b border-slate-200 px-4 py-2.5 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-slate-400 font-mono truncate ml-2">
                    {item.href && item.href.startsWith("http") ? item.href.replace("https://","") : "yourwebsite.com"}
                  </div>
                </div>
                {/* Website mock preview */}
                <div
                  className="relative h-52 flex flex-col items-center justify-center gap-3 px-6 text-center"
                  style={{ background: `linear-gradient(135deg, ${item.accentFrom} 0%, ${item.accentTo} 100%)` }}
                >
                  <div className="opacity-60 mb-1">{item.icon}</div>
                  {item.lines.map((line, j) => (
                    <div
                      key={j}
                      className={`${j === 0 ? "text-white font-bold text-lg" : j === 1 ? "text-white/70 text-xs" : "bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mt-1"}`}
                    >
                      {line}
                    </div>
                  ))}
                  <div className="absolute top-3 left-3">
                    <span className={`${item.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {item.badge}
                    </span>
                  </div>
                </div>
                {/* Card body */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.label}</h3>
                  <p className="text-slate-400 text-sm mb-5">{item.tagline}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all text-sm"
                    >
                      View Demo <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-400 font-semibold rounded-lg text-sm cursor-not-allowed">
                      Coming Soon
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-slate-500 mb-5 text-lg">
              Want to see what your business website could look like?
            </p>
            <button
              onClick={scrollToContact}
              className="px-9 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-md transition-all active:scale-95 text-lg"
            >
              Book a Free 10-Minute Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── Services Section ── */}
      <section id="services" className="py-24 px-4 bg-white border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Everything you need, nothing you don't</h2>
            <p className="text-lg text-slate-600">We handle the technical heavy lifting so you can focus on the job.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Custom website design",
              "Mobile-friendly layout",
              "Click-to-call buttons",
              "Contact forms",
              "Google Maps integration",
              "Service pages",
              "Basic local SEO setup",
              "Monthly maintenance and small updates"
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 rounded-xl p-6 border border-border shadow-sm flex items-start gap-4"
              >
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <span className="font-medium text-slate-800">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-slate-500 text-lg">Simple. Fast. Zero upfront risk.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Quick call",
                desc: "We have a short 10-minute call to learn about your business, services, and what you're looking for.",
                icon: <Phone className="w-6 h-6 text-primary" />,
              },
              {
                step: "2",
                title: "I build your site",
                desc: "I design a clean, professional website for your business — completely for free. No upfront payment needed.",
                icon: <Globe className="w-6 h-6 text-primary" />,
              },
              {
                step: "3",
                title: "You review it",
                desc: "I send you the site to look at. You give feedback, request changes, or approve it — all before paying anything.",
                icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
              },
              {
                step: "4",
                title: "Pay once, then $40/month",
                desc: "Love what you see? Pay the one-time fee and it's yours. Then I manage everything — hosting, updates, and maintenance — for just $40/month.",
                icon: <Star className="w-6 h-6 text-primary" />,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm relative"
              >
                <div className="absolute -top-4 left-7 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm shadow-md">
                  {item.step}
                </div>
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mt-2">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={scrollToContact}
              className="px-10 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg transition-all active:scale-95 text-lg"
            >
              Book a Free 10-Minute Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── About Me ── */}
      <section className="py-24 px-6 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12"
          >
            <div className="shrink-0">
              <div className="w-36 h-36 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-xl shadow-blue-200">
                <span className="text-5xl font-black text-white">TZ</span>
              </div>
            </div>
            <div className="space-y-5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary font-bold text-sm px-4 py-1.5 rounded-full">
                About Me
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Hi, I'm Tai Zaken.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                I build simple, high-converting websites for local service businesses. My goal isn't just to make your site look good — it's to help you get more calls and customers.
              </p>
              <p className="text-slate-500 leading-relaxed">
                I work directly with business owners — no middlemen, no agencies, no delays. You get a clean, professional site that works on any device, loads fast, and makes it dead easy for customers to reach you.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                {["Fast turnaround", "Simple one-time payment", "Built for local service businesses", "Designed to get more calls"].map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Mid-page CTA ── */}
      <section
        className="py-20 px-6 text-white text-center"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Want to see what your business website could look like?
          </h2>
          <p className="text-slate-300 text-lg">
            We'll build a free preview of your site in 24–48 hours. No commitment. No credit card.
          </p>
          <button
            onClick={scrollToContact}
            className="px-10 py-4 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-lg shadow-xl transition-all active:scale-95 text-lg"
          >
            Book a Free 10-Minute Demo
          </button>
        </motion.div>
      </section>

      {/* ── Pricing Section ── */}
      <section id="pricing" className="py-24 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-400">No hidden fees. No surprise charges.</p>
          </div>

          <div className="max-w-md mx-auto bg-white rounded-2xl p-8 text-slate-900 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
            <h3 className="text-2xl font-bold mb-2">Local Service Website Plan</h3>
            <div className="my-6 flex flex-col items-center gap-1">
              <span className="text-2xl font-semibold text-slate-400 line-through">$950</span>
              <span className="text-5xl font-extrabold text-slate-900">$350</span>
              <span className="text-sm text-slate-500 mt-1">one-time setup</span>
              <span className="text-sm font-semibold text-red-500 mt-0.5">Offer expires May 31st, 2026</span>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-xl px-5 py-4 mb-6 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-primary uppercase tracking-wide mb-0.5">Then after launch</div>
                <div className="text-slate-700 font-medium text-sm">Hosting, updates &amp; management</div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">$40<span className="text-base font-semibold text-slate-500">/mo</span></div>
            </div>

            <ul className="space-y-4 text-left mb-8">
              {[
                "Custom 1–5 page website",
                "Mobile-friendly design",
                "Contact form",
                "Click-to-call button",
                "Google Maps section",
                "Basic local SEO",
                "Monthly maintenance",
                "Small monthly updates"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={scrollToContact}
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors text-lg shadow-md"
            >
              Book a Free 10-Minute Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── Built For Local Service Businesses ── */}
      <section id="industries" className="py-24 px-6 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Built For Local Service Businesses</h2>
          <p className="text-slate-500 text-lg mb-14">If your business takes service calls, we know how to build your site.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { label: "Plumbers", icon: <Wrench className="w-6 h-6" /> },
              { label: "Landscapers", icon: <Leaf className="w-6 h-6" /> },
              { label: "Pressure Washing", icon: <Droplets className="w-6 h-6" /> },
              { label: "Cleaning Services", icon: <Star className="w-6 h-6" /> },
              { label: "Mobile Detailers", icon: <Car className="w-6 h-6" /> },
              { label: "Small Gyms", icon: <Dumbbell className="w-6 h-6" /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md hover:border-primary/40 hover:bg-white transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <span className="font-semibold text-slate-700 text-sm text-center">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200 max-w-xl mx-auto">
            <p className="text-slate-600 font-medium">Don't see your industry? <span className="text-primary font-bold">We build for any local service business.</span></p>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What our clients say</h2>
            <p className="text-slate-400 text-lg">Real businesses. Real results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-6"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-slate-200 text-lg leading-relaxed">
                "Before the new site, people would find us but never call. Now we get messages and calls directly from the website every week. The whole process was super easy — they handled everything."
              </blockquote>
              <div className="flex items-center gap-4 pt-2 border-t border-white/10">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700 shrink-0">
                  <img src="/portfolio-shinebros.png" alt="Shine Bros CR" className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="font-bold text-white">Shine Bros CR</div>
                  <div className="text-slate-400 text-sm">Pressure Washing — Nosara, Costa Rica</div>
                </div>
                <a
                  href="https://shinebroscr.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-primary text-sm font-medium hover:underline shrink-0"
                >
                  shinebroscr.info →
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="bg-primary/10 border border-primary/30 rounded-2xl p-8 flex flex-col justify-center items-center text-center gap-6"
            >
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3">Your business could be next</h3>
                <p className="text-slate-400 leading-relaxed">
                  We're actively building websites for local service businesses. Get your free preview and see what your site could look like.
                </p>
              </div>
              <button
                onClick={scrollToContact}
                className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all active:scale-95 w-full"
              >
                Book a Free 10-Minute Demo
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-16">Why local businesses trust us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Phone className="w-5 h-5 text-primary" />, title: "Built to get more calls", desc: "Every design decision is made to turn a visitor into a phone call. Clear buttons, fast load times, easy contact." },
              { icon: <Wrench className="w-5 h-5 text-primary" />, title: "Just $40/month after launch", desc: "We handle the hosting, security, and updates every month for a flat $40/month — so you never have to think about it." },
              { icon: <MessageCircle className="w-5 h-5 text-primary" />, title: "No confusing tech", desc: "We speak plain English, not developer jargon. You tell us what you need — we make it happen." },
              { icon: <Clock className="w-5 h-5 text-primary" />, title: "Fast turnaround", desc: "Get your new site live in days, not months. We move quickly and don't drag things out." },
              { icon: <Globe className="w-5 h-5 text-primary" />, title: "Designed for local services", desc: "We know what your customers search for when they need a pro — and we build around that." },
              { icon: <Star className="w-5 h-5 text-primary" />, title: "Free preview before you pay", desc: "We build a preview of your site for free. You only pay once you love what you see." },
            ].map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-7 border border-border shadow-sm flex gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{reason.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section id="contact" className="py-24 px-4 bg-white border-t border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Book a Free 10-Minute Demo
              </h2>
              <p className="text-lg text-slate-600">
                Let us show you what a modern, call-generating website looks like for your business. No commitment required.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-bold text-slate-900 text-lg">Tai Zaken — Elevate Media Co.</p>

              <a
                href="tel:7472526889"
                className="flex items-center gap-3 px-5 py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Call or Text</div>
                  <div className="font-bold text-slate-900 group-hover:text-primary transition-colors">(747) 252-6889</div>
                </div>
              </a>

              <a
                href="mailto:elevatemedia.co.team@gmail.com"
                className="flex items-center gap-3 px-5 py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Email</div>
                  <div className="font-bold text-slate-900 group-hover:text-primary transition-colors text-sm">elevatemedia.co.team@gmail.com</div>
                </div>
              </a>

              <a
                href="https://wa.me/17472526889"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3.5 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl transition-colors group"
              >
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-xs text-green-600 font-medium">Chat on</div>
                  <div className="font-bold text-green-700 group-hover:text-green-800 transition-colors">WhatsApp →</div>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-border shadow-sm">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}
