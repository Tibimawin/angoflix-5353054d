import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl bg-gradient-primary p-10 sm:p-14 text-center overflow-hidden shadow-glow">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_50%)]" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
              Pronto para transformar sua TV?
            </h2>
            <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
              Fale com nossa equipa agora e tenha acesso a mais de 15.000 canais em minutos.
            </p>
            <a
              href={waLink("Olá! Quero começar com o IPTV StreamPro agora.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 font-semibold text-foreground hover:bg-background/90 transition"
            >
              <MessageCircle className="size-5" />
              Falar no WhatsApp agora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
