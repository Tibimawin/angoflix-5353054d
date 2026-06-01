import { Trophy, Film, Tv2, Globe, Zap, ShieldCheck } from "lucide-react";

const features = [
  { icon: Trophy, title: "Futebol ao vivo", desc: "Premier League, La Liga, Champions, Girabola, Brasileirão e muito mais." },
  { icon: Film, title: "Filmes & Séries", desc: "Catálogo VOD com lançamentos atualizados toda semana." },
  { icon: Tv2, title: "Qualidade 4K/FHD", desc: "Imagem cristalina, áudio de alta definição, sem buffering." },
  { icon: Globe, title: "Canais internacionais", desc: "Portugal, Brasil, EUA, Reino Unido, África, Europa." },
  { icon: Zap, title: "Antifreezing", desc: "Servidor otimizado com tecnologia anti-travamento." },
  { icon: ShieldCheck, title: "Estabilidade garantida", desc: "Uptime 99.9% e equipe técnica monitorando 24/7." },
];

export function Features() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Tudo que você precisa em um só lugar</h2>
          <p className="mt-3 text-muted-foreground">Entretenimento sem limites, com a qualidade que sua família merece.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-border bg-gradient-card p-6 shadow-card hover:border-primary/50 transition">
              <div className="size-11 grid place-items-center rounded-xl bg-primary/15 text-primary mb-4 group-hover:scale-110 transition">
                <f.icon className="size-5" />
              </div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
