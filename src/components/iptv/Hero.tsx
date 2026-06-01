import { MessageCircle, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import heroTv from "@/assets/hero-tv.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-32 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 -right-32 size-96 rounded-full bg-accent/20 blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground mb-6">
            <Sparkles className="size-3 text-primary" />
            Servidor premium · Entrega para todo o Brasil
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
            IPTV Premium com mais de <span className="text-gradient">15.000 canais</span> ao vivo
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Futebol, filmes, séries e canais internacionais em 4K. Sem travamentos, em qualquer
            dispositivo. Ativação em minutos via WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink("Olá! Quero adquirir o IPTV StreamPro. Pode me passar os detalhes?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:opacity-90 transition"
            >
              <MessageCircle className="size-5" />
              Falar no WhatsApp
            </a>
            <a
              href="#planos"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 font-semibold hover:bg-card transition"
            >
              Ver planos
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <dt className="text-2xl font-bold text-foreground">4K</dt>
              <dd className="text-xs text-muted-foreground mt-1">Ultra HD</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-foreground">24/7</dt>
              <dd className="text-xs text-muted-foreground mt-1">Suporte ativo</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-foreground">+10k</dt>
              <dd className="text-xs text-muted-foreground mt-1">Filmes & séries</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-4 text-primary" /> Servidor estável</span>
            <span className="inline-flex items-center gap-1.5"><Zap className="size-4 text-primary" /> Ativação imediata</span>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-30 -z-10" />
          <img
            src={heroTv}
            alt="Interface IPTV em smart TV com canais ao vivo"
            width={1536}
            height={1024}
            className="rounded-2xl shadow-glow border border-border w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
