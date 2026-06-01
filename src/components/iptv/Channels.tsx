const categories = [
  { name: "Esportes", count: "2.500+" },
  { name: "Filmes", count: "8.000+" },
  { name: "Séries", count: "5.000+" },
  { name: "Infantil", count: "600+" },
  { name: "Internacional", count: "3.200+" },
  { name: "Documentários", count: "1.100+" },
  { name: "Notícias", count: "400+" },
  { name: "Música", count: "300+" },
];

export function Channels() {
  return (
    <section id="canais" className="py-20 border-y border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Conteúdo para toda a família</h2>
          <p className="mt-3 text-muted-foreground">Categorias organizadas para você encontrar tudo rapidamente.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((c) => (
            <div key={c.name} className="rounded-xl border border-border bg-background/50 p-5 hover:bg-card hover:border-primary/50 transition">
              <div className="text-xs text-muted-foreground">{c.count} canais</div>
              <div className="mt-1 font-semibold">{c.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
