import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Como funciona o IPTV?", a: "É um serviço de televisão por internet. Após a contratação, você recebe credenciais para acessar todos os canais e conteúdos em qualquer dispositivo com internet." },
  { q: "Tem teste grátis?", a: "Sim! Oferecemos um teste de 12 horas para você experimentar antes de contratar. Solicite pelo WhatsApp." },
  { q: "Quais formas de pagamento?", a: "Aceitamos Multicaixa Express, Unitel Money, Africell Money e transferência bancária." },
  { q: "Preciso de qual velocidade de internet?", a: "Mínimo de 10 Mbps para Full HD e 25 Mbps para 4K. Quanto mais estável, melhor a experiência." },
  { q: "Funciona em quantos aparelhos?", a: "Depende do plano. Mensal: 1 aparelho. Trimestral: 2. Anual: 3 aparelhos simultâneos." },
  { q: "Posso cancelar quando quiser?", a: "Sim, não existe fidelidade. Você usa enquanto quiser e renova quando preferir." },
  { q: "Quanto tempo demora a ativação?", a: "Após confirmação do pagamento, o acesso é liberado em até 30 minutos." },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Perguntas frequentes</h2>
          <p className="mt-3 text-muted-foreground">Tudo o que você precisa saber antes de contratar.</p>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-xl border border-border bg-card/50 px-5"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
