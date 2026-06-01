import { Star } from "lucide-react";

const items = [
  { name: "Carlos M.", city: "Luanda", text: "Assisto todos os jogos do Benfica em altíssima qualidade. Vale cada kwanza!" },
  { name: "Sandra P.", city: "Benguela", text: "Instalei na Smart TV em 5 minutos. Suporte responde rapidíssimo no WhatsApp." },
  { name: "Edson L.", city: "Huambo", text: "Tenho 3 meses usando e nunca travou. Recomendo para todos os amigos." },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-card/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Clientes satisfeitos em todo o país</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-background/50 p-6 shadow-card">
              <div className="flex gap-0.5 text-gold mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current text-[oklch(0.82_0.14_85)]" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">"{t.text}"</p>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.city}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
