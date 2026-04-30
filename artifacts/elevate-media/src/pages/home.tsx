import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Smartphone, PhoneOff, TrendingDown, Wrench, Clock, Globe, Phone, Star } from "lucide-react";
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

      {/* Hero Section */}
      <section
        className="relative pt-36 pb-28 md:pt-56 md:pb-40 px-6 flex items-center justify-center overflow-hidden min-h-screen"
        style={{ background: "linear-gradient(160deg, #0f172a 0%, #0c1740 60%, #0f172a 100%)" }}
      >
        {/* Blue glow accents */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative w-full max-w-5xl mx-auto text-center">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-400 font-semibold tracking-widest text-sm uppercase mb-8"
          >
            Elevate Media Co.
          </motion.p>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-4"
          >
            Websites That Help<br />
            Local Service Businesses
          </motion.h1>

          {/* Accent line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-blue-400 mb-10 leading-tight"
          >
            Get More Calls
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            We build fast, mobile-friendly websites for plumbers, electricians, rug cleaning companies, pressure washers, landscapers, cleaners, and contractors — then maintain everything for you monthly.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-9 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-xl shadow-blue-900/50 transition-all active:scale-95 text-lg"
            >
              Get a Free Website Preview
            </button>
            <button
              onClick={scrollToPricing}
              className="w-full sm:w-auto px-9 py-4 text-white font-semibold rounded-lg border border-white/25 hover:border-white/50 hover:bg-white/10 transition-all active:scale-95 text-lg"
            >
              See Pricing
            </button>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-400 text-sm"
          >
            <span>No commitment required</span>
            <span className="hidden sm:inline">·</span>
            <span>Free preview in 24–48 hrs</span>
            <span className="hidden sm:inline">·</span>
            <span>Fast turnaround</span>
          </motion.div>
        </div>

        {/* Diagonal cut into the white section below */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden" style={{ height: 80 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <polygon points="0,80 0,60 1440,0 1440,80" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* Zero Risk Guarantee Banner */}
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
                No upfront cost. No contract. No risk. We design your full site, show it to you, and you only pay if you're happy with what you see.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2">
                {[
                  { icon: <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />, text: "We design your site completely for free" },
                  { icon: <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />, text: "You review it before committing to anything" },
                  { icon: <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />, text: "Pay only when you're 100% satisfied" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-700 font-semibold">
                    {item.icon}
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={scrollToContact}
                  className="px-10 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg transition-all active:scale-95 text-lg"
                >
                  See Your Site for Free →
                </button>
              </div>
            </motion.div>
          </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Is your current website costing you jobs?
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Most local service businesses lose customers before they even pick up the phone. Here's why.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <Smartphone className="w-7 h-7 text-red-500" />,
                title: "Looks broken on phones",
                desc: "Over 70% of your customers are searching on a phone. If your site is hard to use on mobile, they're calling your competitor instead.",
              },
              {
                icon: <PhoneOff className="w-7 h-7 text-red-500" />,
                title: "No easy way to call or quote",
                desc: "If a customer has to hunt for your phone number or figure out how to contact you, they won't. They'll just leave.",
              },
              {
                icon: <TrendingDown className="w-7 h-7 text-red-500" />,
                title: "Looks outdated or unprofessional",
                desc: "A bad website tells customers you might do bad work. First impressions matter — and your website is usually the first one.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 border border-red-100 shadow-sm"
              >
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={scrollToContact}
              className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg transition-all active:scale-95 text-base"
            >
              Get a Free Website Preview
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 bg-white border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Everything you need, nothing you don't</h2>
            <p className="text-lg text-slate-600">We handle the technical heavy lifting so you can focus on the job.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium text-slate-800">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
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
              <span className="text-sm font-semibold text-red-500 mt-1">Offer expires May 31st, 2026</span>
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
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={scrollToContact}
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors text-lg shadow-md"
            >
              Get a Free Website Preview
            </button>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Who we build for</h2>
          <p className="text-slate-500 text-lg mb-14">If your business takes service calls, we know how to build your site.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { label: "Plumbing", icon: <Wrench className="w-5 h-5" /> },
              { label: "Electrical", icon: <Star className="w-5 h-5" /> },
              { label: "Rug Cleaning", icon: <CheckCircle2 className="w-5 h-5" /> },
              { label: "Pressure Washing", icon: <Globe className="w-5 h-5" /> },
              { label: "Landscaping", icon: <TrendingDown className="w-5 h-5 rotate-180" /> },
              { label: "Roofing", icon: <CheckCircle2 className="w-5 h-5" /> },
              { label: "HVAC", icon: <Wrench className="w-5 h-5" /> },
              { label: "Cleaning", icon: <Star className="w-5 h-5" /> },
              { label: "Handyman", icon: <Wrench className="w-5 h-5" /> },
              { label: "Any Local Service", icon: <Phone className="w-5 h-5" /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <span className="font-semibold text-slate-700 text-sm text-center">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 px-6 bg-white border-y border-border">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Websites We've Built</h2>
            <p className="text-slate-500 text-lg">Fast, mobile-friendly, and built to get calls.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Shine Bros — real live site */}
            <a
              href="https://shinebroscr.info"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src="/portfolio-shinebros.png"
                  alt="Shine Bros CR"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">Live Site</span>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-slate-900">Shine Bros CR</h3>
                <p className="text-slate-500 mt-1 text-sm">Pressure Washing — Nosara, Costa Rica</p>
                <p className="text-primary text-sm font-medium mt-3 group-hover:underline">shinebroscr.info →</p>
              </div>
            </a>

            {/* Plumbing demo */}
            <a
              href="/demo/plumbing"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src="/portfolio-plumbing.jpg"
                  alt="BlueRidge Plumbing Demo"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">Demo</span>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-slate-900">BlueRidge Plumbing</h3>
                <p className="text-slate-500 mt-1 text-sm">Plumbing — Riverside County, CA</p>
                <p className="text-primary text-sm font-medium mt-3 group-hover:underline">View demo →</p>
              </div>
            </a>

            {/* Rug cleaning demo */}
            <a
              href="/demo/rugcleaning"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src="/portfolio-rugcleaning.jpg"
                  alt="PureClean Rug Co. Demo"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">Demo</span>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-slate-900">PureClean Rug Co.</h3>
                <p className="text-slate-500 mt-1 text-sm">Rug Cleaning — Los Angeles, CA</p>
                <p className="text-primary text-sm font-medium mt-3 group-hover:underline">View demo →</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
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

            {/* CTA card */}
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
                Get a Free Website Preview
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-16">Why local businesses trust us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Phone className="w-5 h-5 text-primary" />, title: "Built to get more calls", desc: "Every design decision is made to turn a visitor into a phone call. Clear buttons, fast load times, easy contact." },
              { icon: <Wrench className="w-5 h-5 text-primary" />, title: "Simple monthly maintenance", desc: "We handle the hosting, security, and updates every month so you never have to think about it." },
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

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-white border-t border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Request your free preview</h2>
              <p className="text-lg text-slate-600">
                Let us show you what a modern, call-generating website looks like for your business. No commitment required.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-700">
                <div className="font-bold text-slate-900">Tai Zaken</div>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <a href="tel:7472526889" className="hover:text-primary transition-colors">(747) 252-6889</a>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <a href="mailto:elevatemedia.co.team@gmail.com" className="hover:text-primary transition-colors">elevatemedia.co.team@gmail.com</a>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
              <a 
                href="https://wa.me/17472526889" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Or chat with us on WhatsApp →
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