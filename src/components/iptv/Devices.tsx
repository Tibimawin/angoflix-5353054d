import { Tv, Smartphone, Monitor, Tablet, Cast, Box } from "lucide-react";

const devices = [
  { icon: Tv, name: "Smart TV" },
  { icon: Smartphone, name: "Android / iOS" },
  { icon: Monitor, name: "PC / Mac" },
  { icon: Box, name: "Fire Stick / MAG" },
  { icon: Cast, name: "Chromecast" },
  { icon: Tablet, name: "Tablet" },
];

export function Devices() {
  return (
    <section id="dispositivos" className="py-20 bg-card/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Funciona em todos os seus aparelhos</h2>
          <p className="mt-3 text-muted-foreground">Assista onde, quando e como quiser. Configuração simples em qualquer dispositivo.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {devices.map((d) => (
            <div key={d.name} className="flex flex-col items-center gap-3 rounded-xl border border-border bg-background/50 p-6 hover:border-primary/50 transition">
              <d.icon className="size-8 text-primary" />
              <span className="text-sm font-medium text-center">{d.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
