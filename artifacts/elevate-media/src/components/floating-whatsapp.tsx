import { Phone } from "lucide-react";

export default function FloatingWhatsapp() {
  return (
    <a
      href="tel:7472526889"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 px-5 rounded-full shadow-xl transition-transform hover:scale-105 active:scale-95 group"
      aria-label="Call or Text"
    >
      <Phone className="w-5 h-5" />
      <span className="font-semibold hidden sm:block group-hover:block transition-all">
        Call or Text
      </span>
    </a>
  );
}