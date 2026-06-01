import { Tv, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="size-8 grid place-items-center rounded-lg bg-gradient-primary shadow-glow">
            <Tv className="size-4 text-primary-foreground" />
          </span>
          <span>StreamPro<span className="text-primary"> IPTV</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <a href="#promocoes" className="hover:text-foreground transition text-promo font-semibold">Promoções</a>
          <a href="#planos" className="hover:text-foreground transition">Planos</a>
          <a href="#canais" className="hover:text-foreground transition">Canais</a>
          <a href="#dispositivos" className="hover:text-foreground transition">Dispositivos</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
        </nav>
        <a
          href={waLink("Olá! Tenho interesse no IPTV StreamPro.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90 transition"
        >
          <MessageCircle className="size-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
