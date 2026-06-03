import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Sparkles, Tv, Smartphone, Film, Check, Globe, Shield, Mail, Zap, Radio, PlayCircle, Heart, Star } from "lucide-react";
const logo = { url: "/brand/angoflix-logo.png" };
const splash = { url: "/screens/splash.jpg" };
const home = { url: "/screens/home.jpg" };
const profile = { url: "/screens/profile.jpg" };
const shorts = { url: "/screens/shorts.jpg" };
const canais = { url: "/screens/canais.jpg" };
const explorar = { url: "/screens/explorar.jpg" };
const filmeDetalhe = { url: "/screens/filme-detalhe.jpg" };
const filmesGrid = { url: "/screens/filmes-grid.jpg" };
const filmesGrid2 = { url: "/screens/filmes-grid2.jpg" };
const justiceiro = { url: "/screens/justiceiro.jpg" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Angoflix — O Melhor App de Streaming de Angola" },
      { name: "description", content: "Angoflix é o melhor aplicativo de streaming de Angola. Filmes, séries, animes, canais ao vivo, shorts e muito mais. Baixe grátis para Android." },
      { property: "og:title", content: "Angoflix — O Melhor App de Streaming de Angola" },
      { property: "og:description", content: "Filmes, séries, animes e canais ao vivo no seu Android. Baixe grátis." },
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
const APK_URL_DROPBOX = "https://www.dropbox.com/scl/fi/2ypfonr936mq4sbn3o80x/AngoFlix-V21.apk?rlkey=aobn7kab450gihd65yi7doeib&st=zihv5gfl&dl=1";
const SUPPORT_EMAIL = "tibimfotografo@gmail.com";

function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <div className="relative rounded-[2.5rem] bg-gradient-to-b from-zinc-800 to-zinc-950 p-2 shadow-2xl border border-white/10">
        <div className="rounded-[2rem] overflow-hidden bg-black">
          <img src={src} alt={alt} className="block w-full h-auto" loading="lazy" />
        </div>
      </div>
    </div>
  );
}

function AngoflixPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <img src={logo.url} alt="Angoflix" className="h-9 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#recursos" className="hover:text-foreground transition-colors">Recursos</a>
            <a href="#galeria" className="hover:text-foreground transition-colors">Galeria</a>
            <a href="#instalar" className="hover:text-foreground transition-colors">Instalação</a>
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
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute inset-0 -z-10 bg-gradient-hero" aria-hidden />
        <div
          className="absolute -z-10 inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 0%, oklch(0.65 0.22 25 / 0.35), transparent 70%)",
          }}
          aria-hidden
        />

        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-promo/40 bg-promo/10 text-promo text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Página Oficial · v1.2.1 · 100% Grátis
            </span>
            <h1 className="mt-6 font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              <span className="bg-gradient-to-r from-promo to-promo-glow bg-clip-text text-transparent">Angoflix</span>
              <br />
              O melhor app de <span className="italic">streaming</span> de Angola
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Filmes, séries, animes, novelas, canais ao vivo, shorts e muito mais — tudo num só app, gratuito e feito para si.
            </p>

            <div className="mt-10 flex flex-col gap-4 justify-center lg:justify-start items-center lg:items-start">
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={APK_URL}
                  className="group inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-lg shadow-promo hover:scale-105 transition-transform"
                >
                  <Download className="w-6 h-6 group-hover:animate-bounce" />
                  Baixar Aplicativo (APK)
                </a>
                <a
                  href={APK_URL_DROPBOX}
                  className="inline-flex items-center gap-2 px-6 py-5 rounded-full border border-border bg-card/80 text-foreground font-semibold text-base hover:border-promo/40 hover:bg-card transition-colors"
                >
                  <Download className="w-5 h-5 text-promo" /> Link Alternativo (Dropbox)
                </a>
              </div>
              <a href="#galeria" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Ver o app em ação ↓
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Android 6.0+ · v1.2.1 · ~25 MB · sem assinatura</p>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 -z-10 rounded-full blur-3xl bg-promo/30" aria-hidden />
            <div className="grid grid-cols-2 gap-4">
              <PhoneFrame src={splash.url} alt="Splash screen do Angoflix" className="rotate-[-6deg] translate-y-6" />
              <PhoneFrame src={home.url} alt="Tela inicial do Angoflix" className="rotate-[6deg]" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Quick */}
      <section className="py-10 border-y border-border/40 bg-card/30">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: "Filmes", l: "Catálogo amplo" },
            { v: "Séries", l: "Episódios completos" },
            { v: "Ao Vivo", l: "Canais e Jogos" },
            { v: "Animes", l: "DUB & LEG" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-2xl md:text-3xl font-bold text-gradient-promo">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="recursos" className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl">Tudo o que precisa, num só app</h2>
            <p className="mt-4 text-muted-foreground text-lg">O Angoflix reúne o melhor entretenimento numa experiência fluida, moderna e pensada para Angola.</p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Film, title: "Filmes & Séries", desc: "Catálogo com centenas de títulos dublados e legendados, sempre atualizado." },
              { icon: Radio, title: "Canais Ao Vivo", desc: "Desporto, notícias, novelas e canais internacionais — direto no seu telemóvel." },
              { icon: PlayCircle, title: "Shorts", desc: "Cenas curtas e momentos marcantes para ver no estilo feed vertical." },
              { icon: Tv, title: "Animes & Doramas", desc: "Coleção completa de animes e doramas com áudio original ou dublagem." },
              { icon: Smartphone, title: "Otimizado para Android", desc: "Leve, rápido e compatível com telemóveis, tablets e Android TV." },
              { icon: Heart, title: "Favoritos & Lista", desc: "Guarde o que quer ver depois e continue de onde parou." },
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

      {/* Gallery */}
      <section id="galeria" className="py-24 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl">O Angoflix por dentro</h2>
            <p className="mt-4 text-muted-foreground text-lg">Capturas reais do aplicativo. Veja como é simples navegar, descobrir e assistir.</p>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { src: home.url, label: "Início" },
              { src: filmeDetalhe.url, label: "Detalhe do filme" },
              { src: filmesGrid.url, label: "Filmes" },
              { src: filmesGrid2.url, label: "Mais filmes" },
              { src: justiceiro.url, label: "Para você" },
              { src: explorar.url, label: "Explorar" },
              { src: canais.url, label: "Canais ao vivo" },
              { src: shorts.url, label: "Shorts" },
              { src: profile.url, label: "Minha conta" },
              { src: splash.url, label: "Abertura" },
            ].map((s) => (
              <div key={s.label} className="group">
                <PhoneFrame src={s.src} alt={s.label} />
                <p className="mt-3 text-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Install */}
      <section id="instalar" className="py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl">Comece em 3 passos</h2>
            <p className="mt-4 text-muted-foreground text-lg">Instale o Angoflix no seu Android em menos de um minuto.</p>

            <ol className="mt-10 space-y-6">
              {[
                { t: "Baixe o APK", d: "Toque no botão de download e guarde o ficheiro no seu dispositivo." },
                { t: "Permita a instalação", d: "Nas Definições, autorize a instalação de apps de fontes externas, se solicitado." },
                { t: "Abra e divirta-se", d: "Pronto! Abra o Angoflix e mergulhe no melhor do streaming." },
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
            <h3 className="font-display font-bold text-3xl">Está incluído</h3>
            <ul className="mt-6 space-y-3">
              {[
                "Filmes, séries, animes e novelas",
                "Canais ao vivo e jogos em direto",
                "Shorts e descobertas diárias",
                "Lista pessoal e favoritos",
                "Atualizações regulares e gratuitas",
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
            <a
              href={APK_URL_DROPBOX}
              className="mt-3 inline-flex w-full justify-center items-center gap-2 px-7 py-3 rounded-full border border-border bg-card/60 text-foreground font-semibold hover:border-promo/40 hover:bg-card transition-colors"
            >
              <Download className="w-4 h-4 text-promo" /> Link Alternativo (Dropbox)
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">Android · v1.2.1 · ~25 MB · 100% grátis</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-card/30">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-center">Perguntas frequentes</h2>
          <div className="mt-12 space-y-4">
            {[
              { q: "O Angoflix é mesmo gratuito?", a: "Sim. O Angoflix é 100% gratuito — sem assinaturas obrigatórias e sem cobranças escondidas." },
              { q: "Preciso criar uma conta?", a: "Pode usar como visitante ou criar uma conta para sincronizar a sua lista, favoritos e moedas." },
              { q: "Funciona em Android TV?", a: "Sim. Funciona em telemóveis, tablets e Android TV com Android 6.0 ou superior." },
              { q: "É seguro instalar?", a: "Sim. O APK oficial é distribuído nesta página, sem qualquer código malicioso." },
              { q: "Tem canais ao vivo?", a: "Sim — desporto, notícias, novelas e canais internacionais, todos integrados no app." },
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
            Junte-se à comunidade <span className="text-gradient-promo">Angoflix</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Baixe agora e descubra porque o Angoflix é o app de streaming favorito dos angolanos.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={APK_URL}
              className="inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-lg shadow-promo hover:scale-105 transition-transform"
            >
              <Download className="w-6 h-6" /> Baixar Aplicativo (APK)
            </a>
            <a
              href={APK_URL_DROPBOX}
              className="inline-flex items-center gap-2 px-6 py-5 rounded-full border border-border bg-card/80 text-foreground font-semibold text-base hover:border-promo/40 hover:bg-card transition-colors"
            >
              <Download className="w-5 h-5 text-promo" /> Link Alternativo (Dropbox)
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <img src={logo.url} alt="Angoflix" className="h-8 w-auto mb-3" />
            <p className="text-muted-foreground">O melhor app de streaming de Angola.</p>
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
