import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white border-b border-slate-200 shadow-md py-3"
          : "py-5"
      )}
      style={!isScrolled ? { background: "rgba(15, 23, 42, 0.85)", backdropFilter: "blur(12px)" } : {}}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <img
            src="/logo-transparent.png"
            alt="Elevate Media Co."
            className={cn(
              "h-20 w-auto object-contain transition-all duration-300",
              isScrolled ? "" : "brightness-0 invert"
            )}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo("services")} className={cn("font-medium transition-colors hover:text-primary", isScrolled ? "text-slate-600" : "text-slate-200")}>Services</button>
          <button onClick={() => scrollTo("pricing")} className={cn("font-medium transition-colors hover:text-primary", isScrolled ? "text-slate-600" : "text-slate-200")}>Pricing</button>
          <button onClick={() => scrollTo("industries")} className={cn("font-medium transition-colors hover:text-primary", isScrolled ? "text-slate-600" : "text-slate-200")}>Industries</button>
          <a
            href="tel:7472526889"
            className={cn(
              "flex items-center gap-2 px-5 py-2.5 font-semibold rounded-md border transition-colors",
              isScrolled
                ? "border-slate-300 text-slate-700 hover:border-primary hover:text-primary"
                : "border-white/30 text-white hover:border-white hover:bg-white/10"
            )}
          >
            <Phone className="w-4 h-4" />
            (747) 252-6889
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-md shadow-sm transition-colors"
          >
            Contact
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={cn("w-6 h-6", isScrolled ? "text-slate-900" : "text-white")} />
          ) : (
            <Menu className={cn("w-6 h-6", isScrolled ? "text-slate-900" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          <button onClick={() => scrollTo("services")} className="text-left font-medium text-slate-800 py-2 border-b border-slate-100">Services</button>
          <button onClick={() => scrollTo("pricing")} className="text-left font-medium text-slate-800 py-2 border-b border-slate-100">Pricing</button>
          <button onClick={() => scrollTo("industries")} className="text-left font-medium text-slate-800 py-2 border-b border-slate-100">Industries</button>
          <a
            href="tel:7472526889"
            className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-slate-200 text-slate-800 font-semibold rounded-md hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call (747) 252-6889
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="w-full text-center px-5 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-md shadow-sm"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}
