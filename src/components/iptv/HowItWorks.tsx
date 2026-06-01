const steps = [
  { n: "01", title: "Escolha o plano", desc: "Selecione o plano que mais combina com você e clique em contratar." },
  { n: "02", title: "Faça o pagamento", desc: "Pague via Multicaixa Express, Unitel Money ou transferência bancária." },
  { n: "03", title: "Receba o acesso", desc: "Em minutos enviamos suas credenciais e o guia de instalação." },
];

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Comece em 3 passos simples</h2>
          <p className="mt-3 text-muted-foreground">Sem burocracia. Sem espera. É rápido.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-border bg-gradient-card p-7 shadow-card">
              <div className="text-5xl font-display font-bold text-gradient">{s.n}</div>
              <h3 className="mt-4 font-semibold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
