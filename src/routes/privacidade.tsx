import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";
import logo from "@/assets/angoflix-logo.png.asset.json";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Angoflix" },
      { name: "description", content: "Política de Privacidade do aplicativo Angoflix." },
      { property: "og:title", content: "Política de Privacidade — Angoflix" },
      { property: "og:description", content: "Saiba como o Angoflix trata os seus dados." },
    ],
  }),
  component: PrivacyPage,
});

const SUPPORT_EMAIL = "tibimfotografo@gmail.com";

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo.url} alt="Angoflix" className="h-8 w-auto" />
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-3xl prose-invert">
        <h1 className="font-display font-bold text-4xl md:text-5xl">Política de Privacidade</h1>
        <p className="mt-2 text-sm text-muted-foreground">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">1. Introdução</h2>
            <p>A presente Política de Privacidade descreve como o aplicativo <strong className="text-foreground">Angoflix</strong> ("nós", "nosso") coleta, utiliza e protege as informações dos usuários ("você") ao utilizar nosso aplicativo para Android.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">2. Informações coletadas</h2>
            <p>O Angoflix pode coletar informações técnicas não identificáveis, como modelo do dispositivo, versão do sistema operacional, identificadores de publicidade e dados de uso, com o objetivo de melhorar o desempenho e a experiência do aplicativo.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">3. Uso das informações</h2>
            <p>Os dados coletados são utilizados para: (i) garantir o funcionamento adequado do aplicativo; (ii) realizar análises estatísticas de uso; (iii) exibir anúncios relevantes através de redes de publicidade parceiras.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">4. Anúncios e parceiros</h2>
            <p>O aplicativo pode utilizar redes de publicidade de terceiros que podem coletar identificadores de publicidade do dispositivo. Estes parceiros estão sujeitos às suas próprias políticas de privacidade. Você pode redefinir ou desativar o seu identificador de publicidade nas configurações do Android.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">5. Compartilhamento de dados</h2>
            <p>Não vendemos nem alugamos dados pessoais. Informações podem ser compartilhadas apenas com prestadores de serviços essenciais ao funcionamento do aplicativo (analytics e publicidade) e quando exigido por lei.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">6. Segurança</h2>
            <p>Adotamos medidas técnicas e organizacionais razoáveis para proteger as informações tratadas pelo aplicativo contra acesso não autorizado, alteração ou divulgação.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">7. Crianças</h2>
            <p>O aplicativo não é direcionado a menores de 13 anos. Caso identifiquemos a coleta inadvertida de dados de crianças, providenciaremos a remoção imediata.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">8. Alterações</h2>
            <p>Esta política pode ser atualizada periodicamente. As alterações entram em vigor a partir da publicação desta página.</p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl text-foreground">9. Contato</h2>
            <p>Em caso de dúvidas sobre esta política, entre em contato:</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex items-center gap-2 text-promo hover:underline">
              <Mail className="w-4 h-4" /> {SUPPORT_EMAIL}
            </a>
          </section>
        </div>
      </main>

      <footer className="border-t border-border/40 py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Angoflix. Todos os direitos reservados.
      </footer>
    </div>
  );
}
