import { Check, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const plans = [
  {
    name: "Mensal",
    price: "5.000",
    period: "/mês",
    desc: "Ideal para experimentar",
    features: ["15.000+ canais ao vivo", "Filmes & séries on-demand", "Qualidade Full HD/4K", "1 dispositivo", "Suporte 24/7"],
    popular: false,
  },
  {
    name: "Trimestral",
    price: "13.000",
    period: "/3 meses",
    desc: "Economize 13% com 3 meses",
    features: ["Tudo do plano Mensal", "2 dispositivos simultâneos", "Acesso prioritário", "Adultos opcional", "Atualizações garantidas"],
    popular: true,
  },
  {
    name: "Anual",
    price: "45.000",
    period: "/ano",
    desc: "Melhor custo-benefício — 25% off",
    features: ["Tudo do plano Trimestral", "3 dispositivos simultâneos", "Suporte VIP", "Sem reajuste no ano", "Garantia de estabilidade"],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="planos" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Planos transparentes, sem fidelidade</h2>
          <p className="mt-3 text-muted-foreground">Escolha o melhor para você. Pagamento via Multicaixa Express, Unitel Money ou transferência.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-7 flex flex-col ${
                p.popular
                  ? "border-primary bg-gradient-card shadow-glow"
                  : "border-border bg-card/50 shadow-card"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  MAIS POPULAR
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{p.price}</span>
                <span className="text-sm text-muted-foreground">Kz{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={waLink(`Olá! Quero contratar o plano ${p.name} (${p.price} Kz${p.period}) do StreamPro IPTV.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition ${
                  p.popular
                    ? "bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
                    : "border border-border bg-background hover:bg-card"
                }`}
              >
                <MessageCircle className="size-4" />
                Contratar agora
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-8">
          * Preços ilustrativos. Confirme valores e formas de pagamento atualizadas no WhatsApp.
        </p>
      </div>
    </section>
  );
}
