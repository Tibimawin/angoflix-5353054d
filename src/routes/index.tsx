import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Sparkles, Tv, Smartphone, Film, Check, Globe, Shield, Mail, Zap } from "lucide-react";
import heroImg from "@/assets/angoflix-hero.jpg";
import logo from "@/assets/angoflix-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Angoflix — Player de Vídeo de Alta Performance para Android" },
      { name: "description", content: "Angoflix é um player de vídeo moderno para Android com streaming otimizado, suporte a alta definição e interface intuitiva." },
      { property: "og:title", content: "Angoflix — Player de Vídeo para Android" },
      { property: "og:description", content: "Player de vídeo de alta performance, otimizado para dispositivos Android." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: logo.url },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "icon", href: logo.url },
    ],
  }),
  component: AngoflixPage,
});

const APK_URL = "https://www.mediafire.com/file/lp4m900xixlo4gh/AngoFlix_V21.apk/file";
const SUPPORT_EMAIL = "tibimfotografo@gmail.com";

function AngoflixPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <img src={logo.url} alt="Angoflix" className="h-9 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Recursos</a>
            <a href="#install" className="hover:text-foreground transition-colors">Instalação</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <a
            href={APK_URL}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-semibold text-sm shadow-promo hover:scale-105 transition-transform"
          >
            <Download className="w-4 h-4" /> Baixar
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32">
        <div
          className="absolute inset-0 -z-10 opacity-30"
          style={{ backgroundImage: `url(${heroImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/90 to-background" aria-hidden />

        <div className="container mx-auto px-6 text-center max-w-4xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-promo/40 bg-promo/10 text-promo text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> App gratuito · Android
          </span>
          <h1 className="mt-6 font-display font-bold text-5xl md:text-7xl leading-[1.05] tracking-tight">
            Player de Vídeo de <span className="bg-gradient-to-r from-promo to-promo-glow bg-clip-text text-transparent">Alta Performance</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            <strong className="text-foreground">Angoflix</strong> é um player de vídeo moderno com streaming otimizado para dispositivos Android, suporte a alta definição e uma interface limpa e intuitiva.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href={APK_URL}
              className="group inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-lg shadow-promo hover:scale-105 transition-transform"
            >
              <Download className="w-6 h-6 group-hover:animate-bounce" />
              Baixar Aplicativo (APK)
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Compatível com Android 6.0+ · ~25 MB</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl">Recursos do Aplicativo</h2>
            <p className="mt-4 text-muted-foreground text-lg">Tecnologia de reprodução de vídeo otimizada para a melhor experiência em Android.</p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Streaming Otimizado", desc: "Algoritmo de buffer adaptativo que ajusta a qualidade conforme a sua conexão." },
              { icon: Tv, title: "Suporte HD & 4K", desc: "Reprodução em alta definição com decodificação por hardware quando disponível." },
              { icon: Smartphone, title: "Otimizado para Android", desc: "Aplicativo leve, rápido e compatível com celulares, tablets e Android TV." },
              { icon: Globe, title: "Múltiplos Formatos", desc: "Compatibilidade com os principais codecs e formatos de vídeo do mercado." },
              { icon: Film, title: "Interface Intuitiva", desc: "Design moderno e organizado para uma navegação simples e agradável." },
              { icon: Shield, title: "Seguro e Estável", desc: "Aplicativo verificado, com atualizações regulares e foco em desempenho." },
            ].map((f) => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-border bg-gradient-to-br from-card to-card/40 hover:border-promo/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-promo/15 text-promo grid place-items-center group-hover:bg-promo group-hover:text-white transition-colors">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="mt-4 font-display font-semibold text-xl">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to install */}
      <section id="install" className="py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl">Instalação em 3 passos</h2>
            <p className="mt-4 text-muted-foreground text-lg">Instale o Angoflix no seu dispositivo Android em menos de um minuto.</p>

            <ol className="mt-10 space-y-6">
              {[
                { t: "Baixe o APK", d: "Toque no botão de download e salve o arquivo no seu dispositivo." },
                { t: "Permita a instalação", d: "Em Configurações, autorize a instalação de aplicativos de fontes externas, se solicitado." },
                { t: "Abra e utilize", d: "Pronto! Abra o aplicativo e comece a usar imediatamente." },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-promo to-promo-glow grid place-items-center font-bold text-white">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl">{s.t}</h3>
                    <p className="text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-promo/20 via-card to-card border border-promo/30 shadow-promo">
            <img src={logo.url} alt="Angoflix" className="h-10 w-auto mb-6" />
            <h3 className="font-display font-bold text-3xl">Características técnicas</h3>
            <ul className="mt-6 space-y-3">
              {[
                "Decodificação por hardware (quando suportado)",
                "Buffer adaptativo conforme a conexão",
                "Interface responsiva e otimizada",
                "Atualizações automáticas",
                "Baixo consumo de bateria",
              ].map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-promo" /> <span>{b}</span>
                </li>
              ))}
            </ul>

            <a
              id="download"
              href={APK_URL}
              className="mt-8 inline-flex w-full justify-center items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-lg shadow-promo hover:scale-[1.02] transition-transform"
            >
              <Download className="w-5 h-5" /> Baixar Aplicativo (APK)
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">Versão para Android · ~25 MB</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-card/30">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-center">Perguntas frequentes</h2>
          <div className="mt-12 space-y-4">
            {[
              { q: "O aplicativo é gratuito?", a: "Sim. O Angoflix é um aplicativo gratuito, sem assinaturas ou cobranças." },
              { q: "Preciso criar uma conta?", a: "Não. Basta instalar e abrir para começar a utilizar o player." },
              { q: "Quais dispositivos são compatíveis?", a: "Smartphones, tablets e dispositivos Android TV com Android 6.0 ou superior." },
              { q: "É seguro instalar?", a: "Sim. O APK é distribuído oficialmente neste site, sem código malicioso." },
            ].map((item) => (
              <details key={item.q} className="group p-5 rounded-xl border border-border bg-card/60 hover:border-promo/40 transition-colors">
                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
                  {item.q}
                  <span className="text-promo group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <img src={logo.url} alt="Angoflix" className="h-16 w-auto mx-auto mb-6" />
          <h2 className="font-display font-bold text-4xl md:text-6xl leading-tight">
            Experimente o Angoflix agora
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Baixe o aplicativo e tenha uma experiência de reprodução de vídeo fluida no seu Android.
          </p>
          <a
            href={APK_URL}
            className="mt-8 inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-lg shadow-promo hover:scale-105 transition-transform"
          >
            <Download className="w-6 h-6" /> Baixar Aplicativo (APK)
          </a>
        </div>
      </section>

      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <img src={logo.url} alt="Angoflix" className="h-8 w-auto mb-3" />
            <p className="text-muted-foreground">Player de vídeo de alta performance para Android.</p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Legal</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link to="/privacidade" className="hover:text-foreground transition-colors inline-flex items-center gap-2">
                  <Shield className="w-4 h-4" /> Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Suporte</h4>
            <p className="text-muted-foreground">Contato:</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex items-center gap-2 text-promo hover:underline">
              <Mail className="w-4 h-4" /> {SUPPORT_EMAIL}
            </a>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-8 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Angoflix. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
