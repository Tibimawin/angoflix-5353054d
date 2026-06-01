## Página de Venda de IPTV

Landing page completa em português, com estética "Midnight Indigo" (azul-marinho profundo + acentos indigo elétricos), foco em conversão via WhatsApp (+244 930 717 724).

### Estrutura (rota única `/`)

1. **Header fixo** — logo "StreamPro IPTV", navegação (Início, Planos, Canais, FAQ, Contato) e botão CTA "Falar no WhatsApp".
2. **Hero** — título forte ("IPTV Premium em Angola — Mais de 15.000 canais"), subtítulo, dois CTAs (Ver Planos / WhatsApp), badges de confiança (4K, 24/7, Teste grátis), mockup visual de TV/celular.
3. **Recursos/Benefícios** — grid de 6 cards: Canais ao vivo, Futebol (Premier, La Liga, Champions), Filmes & Séries, Qualidade 4K/FHD, Multi-dispositivos, Antifreezing.
4. **Categorias de Canais** — destaque visual com logos/categorias (Esportes, Filmes, Infantil, Internacional, Documentários, Adulto opcional).
5. **Planos & Preços** — 3 cards (Mensal, Trimestral, Anual) com plano "Mais Popular" destacado. Preços de exemplo em Kz com nota "valores ilustrativos — confirme no WhatsApp". Cada card tem CTA que abre WhatsApp com mensagem pré-preenchida.
6. **Dispositivos Compatíveis** — Smart TV, Android, iOS, Fire Stick, MAG, PC, Chromecast.
7. **Como Funciona** — 3 passos: Escolha o plano → Pague → Receba credenciais em minutos.
8. **Depoimentos** — 3 cartões de clientes.
9. **FAQ** — accordion com perguntas comuns (formas de pagamento, instalação, teste grátis, estabilidade, cancelamento).
10. **CTA final** — banner full-width "Comece agora" + WhatsApp.
11. **Footer** — contato, redes, copyright.

### Conversão WhatsApp
- Botão flutuante fixo (canto inferior direito) em todas as seções.
- Todos os CTAs abrem `https://wa.me/244930717724?text=...` com mensagem contextual ao plano clicado.

### Planos (exemplo, ajustáveis)
- Mensal — 5.000 Kz
- Trimestral — 13.000 Kz (Mais Popular)
- Anual — 45.000 Kz

### Detalhes técnicos
- Nova rota `src/routes/index.tsx` substituindo o placeholder.
- Componentes em `src/components/iptv/` (Header, Hero, Features, Channels, Pricing, Devices, HowItWorks, Testimonials, FAQ, CTASection, Footer, WhatsAppFloat).
- Tokens semânticos em `src/styles.css` (paleta Midnight Indigo em oklch, gradientes, sombras com glow indigo, fonte display "Space Grotesk" + body "Inter").
- SEO completo em `head()` (title, description, og tags em PT).
- shadcn já disponível (Button, Card, Accordion, Badge).
- Ícones via `lucide-react`.
- Imagem hero gerada (mockup TV com interface IPTV).

### Fora do escopo
- Sem backend, sem checkout, sem auth. Conversão 100% via WhatsApp.