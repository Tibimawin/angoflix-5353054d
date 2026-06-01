import { useEffect, useState } from "react";
import { Flame, MessageCircle, Check, Clock } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

function getTarget() {
  // Promo expira em 3 dias a partir de agora (persistido na sessão)
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem("promo_target");
    if (saved) return parseInt(saved, 10);
    const target = Date.now() + 3 * 24 * 60 * 60 * 1000;
    window.localStorage.setItem("promo_target", String(target));
    return target;
  }
  return Date.now() + 3 * 24 * 60 * 60 * 1000;
}

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  const [target, setTarget] = useState<number>(() => Date.now() + 3 * 24 * 60 * 60 * 1000);

  useEffect(() => {
    setTarget(getTarget());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const perks = [
  "15.000+ canais ao vivo + filmes e séries",
  "Qualidade 4K/Full HD sem travamentos",
  "2 dispositivos simultâneos",
  "Suporte VIP 24/7 via WhatsApp",
  "Ativação imediata após confirmação",
];

export function Promotions() {
  const { days, hours, minutes, seconds } = useCountdown();
  const blocks = [
    { label: "Dias", value: days },
    { label: "Horas", value: hours },
    { label: "Min", value: minutes },
    { label: "Seg", value: seconds },
  ];

  return (
    <section id="promocoes" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="absolute top-10 left-1/4 size-72 rounded-full bg-promo/30 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-80 rounded-full bg-promo-glow/30 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-promo/40 bg-promo/10 px-4 py-1.5 text-xs font-semibold text-promo uppercase tracking-wider animate-pulse">
            <Flame className="size-4" />
            Por tempo limitado
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold">
            Oferta <span className="text-gradient-promo">Black Stream</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            6 meses de IPTV premium com 44% de desconto. Só esta semana.
          </p>
        </div>

        <div className="relative rounded-3xl border-2 border-promo/40 bg-gradient-promo-card shadow-promo overflow-hidden">
          <div className="absolute top-0 right-0 bg-promo text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl">
            -44% OFF
          </div>

          <div className="grid lg:grid-cols-2 gap-8 p-8 sm:p-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-promo uppercase tracking-wider">
                <Flame className="size-4" />
                Plano Semestral · Exclusivo
              </div>
              <h3 className="mt-3 text-3xl sm:text-4xl font-bold">Pague 6 meses, assista sem preocupação</h3>

              <div className="mt-6 flex items-end gap-3">
                <span className="text-muted-foreground line-through text-xl">R$ 179,40</span>
                <span className="text-5xl sm:text-6xl font-bold text-gradient-promo">R$ 99,90</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Equivalente a apenas <strong className="text-foreground">R$ 16,65/mês</strong>
              </p>

              <ul className="mt-6 space-y-2.5 text-sm">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check className="size-4 text-promo shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <a
                href={waLink(
                  "Olá! Quero aproveitar a promoção Black Stream — Plano Semestral por R$ 99,90."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-promo px-7 py-3.5 font-semibold text-white shadow-promo hover:opacity-90 transition w-full sm:w-auto"
              >
                <MessageCircle className="size-5" />
                Garantir promoção no WhatsApp
              </a>
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2 text-sm font-semibold text-promo mb-4">
                <Clock className="size-4" />
                A promoção termina em:
              </div>
              <div className="grid grid-cols-4 gap-3">
                {blocks.map((b) => (
                  <div
                    key={b.label}
                    className="rounded-2xl border border-promo/30 bg-background/40 backdrop-blur-sm py-5 text-center"
                  >
                    <div className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                      {String(b.value).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                      {b.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-border bg-background/40 p-4 text-sm">
                <p className="text-foreground font-semibold">🔥 Bônus exclusivo</p>
                <p className="text-muted-foreground mt-1">
                  Ganhe <strong className="text-foreground">+1 mês grátis</strong> ao indicar um amigo após contratar.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          * Oferta válida enquanto durarem as vagas. Pagamento via Pix, cartão ou transferência.
        </p>
      </div>
    </section>
  );
}
