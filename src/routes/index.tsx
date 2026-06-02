import { createFileRoute } from "@tanstack/react-router";
import { Download, Play, Sparkles, Tv, Smartphone, Film, Star, Check, Globe } from "lucide-react";
import heroImg from "@/assets/angoflix-hero.jpg";
import logo from "@/assets/angoflix-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Angoflix — Filmes e séries grátis no seu celular" },
      { name: "description", content: "Baixe o Angoflix grátis e assista a milhares de filmes, séries e novelas em alta qualidade. 100% gratuito, sem mensalidade." },
      { property: "og:title", content: "Angoflix — App de streaming 100% grátis" },
      { property: "og:description", content: "Baixe o Angoflix e assista filmes e séries sem pagar nada." },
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

const APK_URL = "#download";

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
            <a href="#install" className="hover:text-foreground transition-colors">Como instalar</a>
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
          className="absolute inset-0 -z-10 opacity-40"
          style={{ backgroundImage: `url(${heroImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/85 to-background" aria-hidden />

        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-promo/40 bg-promo/10 text-promo text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> 100% Grátis · Sem mensalidade
            </span>
            <h1 className="mt-6 font-display font-bold text-5xl md:text-7xl leading-[1.05] tracking-tight">
              Cinema na palma da <span className="bg-gradient-to-r from-promo to-promo-glow bg-clip-text text-transparent">sua mão</span>.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl">
              O <strong className="text-foreground">Angoflix</strong> é o app gratuito feito em Angola para assistir milhares de filmes, séries e novelas em alta qualidade, onde e quando quiser.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={APK_URL}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-base shadow-promo hover:scale-105 transition-transform"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Baixar Angoflix grátis
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-border bg-card/50 backdrop-blur hover:bg-card transition-colors font-semibold"
              >
                Saber mais
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
                <span className="ml-2 font-semibold text-foreground">4.9</span>
              </div>
              <div>+50.000 downloads</div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative mx-auto">
            <div className="absolute -inset-10 bg-promo/30 blur-3xl rounded-full -z-10" aria-hidden />
            <div className="relative w-[280px] md:w-[320px] aspect-[9/19] rounded-[2.5rem] border-[10px] border-zinc-900 shadow-2xl overflow-hidden bg-zinc-900">
              <img src={heroImg} alt="Angoflix app preview" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full" />
              <img src={logo.url} alt="Angoflix" className="absolute top-12 left-1/2 -translate-x-1/2 h-8 w-auto" />
              <div className="absolute bottom-6 inset-x-5 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <p className="text-xs text-white/80">Em destaque</p>
                <p className="font-bold text-white">Continue assistindo</p>
                <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-promo rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-4xl md:text-5xl">Tudo que você ama, sem pagar nada</h2>
            <p className="mt-4 text-muted-foreground text-lg">Recursos pensados para uma experiência cinematográfica completa.</p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Film, title: "Milhares de títulos", desc: "Catálogo enorme de filmes, séries, novelas e desenhos atualizado todos os dias." },
              { icon: Tv, title: "Qualidade HD & 4K", desc: "Assista em alta definição com transmissão suave, mesmo em conexões mais lentas." },
              { icon: Smartphone, title: "Funciona em qualquer Android", desc: "Leve, rápido e otimizado para celulares, tablets e TV Box." },
              { icon: Globe, title: "Legendado e dublado", desc: "Escolha o áudio e a legenda que preferir em um toque." },
              { icon: Sparkles, title: "Sem anúncios irritantes", desc: "Foque no que importa: a história que você está vendo." },
              { icon: Download, title: "Download offline", desc: "Baixe e assista onde quiser, sem usar a sua internet." },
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
            <h2 className="font-display font-bold text-4xl md:text-5xl">Comece em 3 passos</h2>
            <p className="mt-4 text-muted-foreground text-lg">Instale o Angoflix no seu Android em menos de um minuto.</p>

            <ol className="mt-10 space-y-6">
              {[
                { t: "Baixe o APK", d: "Toque no botão de download e salve o arquivo no seu celular." },
                { t: "Permita a instalação", d: "Vá em Configurações e ative \"Fontes desconhecidas\" caso solicitado." },
                { t: "Abra e aproveite", d: "Pronto! Escolha um título e dê play. Não precisa criar conta." },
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
                "Acesso total ao catálogo",
                "Sem cobrança, agora e sempre",
                "Atualizações automáticas",
                "Suporte rápido via WhatsApp",
                "Compatível com Chromecast",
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
              <Download className="w-5 h-5" /> Baixar agora — Grátis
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
              { q: "O Angoflix é realmente grátis?", a: "Sim! 100% gratuito, sem mensalidade, sem cartão de crédito e sem pegadinhas." },
              { q: "Preciso criar uma conta?", a: "Não. Basta baixar o app, abrir e começar a assistir imediatamente." },
              { q: "Funciona na minha Smart TV?", a: "Sim, funciona em Android TV, TV Box e qualquer dispositivo Android. Também é possível usar Chromecast." },
              { q: "É seguro instalar?", a: "Sim, o APK é verificado e não contém vírus. Recomendamos baixar somente do site oficial." },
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
            Pronto para começar a maratonar?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Junte-se a milhares de pessoas que já assistem de graça no Angoflix.
          </p>
          <a
            href={APK_URL}
            className="mt-8 inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-promo to-promo-glow text-white font-bold text-lg shadow-promo hover:scale-105 transition-transform"
          >
            <Download className="w-6 h-6" /> Baixar Angoflix grátis
          </a>
        </div>
      </section>

      <footer className="border-t border-border/40 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Angoflix. Todos os direitos reservados.
      </footer>
    </div>
  );
}
