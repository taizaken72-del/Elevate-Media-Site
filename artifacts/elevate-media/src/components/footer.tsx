import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <img src="/logo-transparent.png" alt="Elevate Media Co." className="h-12 w-auto object-contain brightness-0 invert" />
          <p className="text-slate-400">Simple websites. More calls. Less stress.</p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-primary transition-colors">Services</button></li>
            <li><button onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-primary transition-colors">Pricing</button></li>
            <li><button onClick={() => document.getElementById("industries")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-primary transition-colors">Industries</button></li>
            <li><button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-primary transition-colors">Contact</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-slate-400">
            <li>(747) 252-6889</li>
            <li>elevatemedia.co.team@gmail.com</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between">
        <p>&copy; {new Date().getFullYear()} Elevate Media Co. All rights reserved.</p>
      </div>
    </footer>
  );
}