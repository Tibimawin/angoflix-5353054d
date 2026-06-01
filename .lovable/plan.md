## Resumo
Adicionar seção de promoções por tempo limitado com contagem regressiva e badge de desconto, e converter todos os preços de Kwanzas (Kz) para Reais (R$) com valores de mercado brasileiro.

## O que será feito

### 1. Nova seção `Promotions.tsx`
- Componente posicionado entre `Hero` e `Features` na landing page
- Banner de urgência com fundo em tom quente (vermelho/laranja) que contrasta com o Midnight Indigo
- Badge "POR TEMPO LIMITADO" animado/pulsante
- Contagem regressiva visual (dias, horas, minutos) — implementada com estado client-side (useEffect)
- Oferta especial: **Plano Semestral** por R$ 99,90 (de R$ 179,40) — 44% OFF
  - Preço original riscado
  - Preço promocional em destaque grande
  - Lista de benefícios inclusos
  - CTA para WhatsApp com mensagem contextual sobre a promoção
- Design: fundo com gradiente quente (vermelho-alaranjado), tipografia em negrito, sombra de glow na cor do destaque

### 2. Conversão de preços para Reais
Atualizar `Pricing.tsx` e todos os CTAs de WhatsApp:

| Plano | Preço Novo (R$) | Desconto vs Mensal |
|-------|-----------------|-------------------|
| Mensal | R$ 29,90/mês | — |
| Trimestral | R$ 69,90/3 meses | ~22% OFF |
| Anual | R$ 199,90/ano | ~44% OFF |

- Todos os textos de preço mudam de "Kz" para "R$"
- Descrições de desconto atualizadas para refletir economia real
- Links de WhatsApp com mensagens em reais
- Nota de rodapé atualizada para "Pix, cartão ou transferência"

### 3. Ajustes em outros componentes
- `Hero.tsx`: remover referências a "Angola", atualizar headline para público brasileiro
- `index.tsx`: atualizar meta tags (title e description) para Brasil
- `Footer.tsx`: atualizar formas de pagamento para Pix, cartão, transferência
- `Header.tsx`: garantir que links de navegação incluam âncora para a seção de promoções

## Design
- A seção de promoções usa uma paleta de destaque quente (vermelho `#e63946`, laranja `#f4a261`) como contraste intenso contra o fundo Midnight Indigo
- O efeito de urgência é reforçado por animação sutil no badge (pulse) e contagem regressiva em tempo real
- Mantém a consistência tipográfica (Space Grotesk + Inter) e o sistema de tokens do `styles.css`

## Arquivos afetados
- `src/components/iptv/Promotions.tsx` (novo)
- `src/components/iptv/Pricing.tsx` (editado)
- `src/components/iptv/Hero.tsx` (editado)
- `src/components/iptv/Footer.tsx` (editado)
- `src/components/iptv/Header.tsx` (editado)
- `src/routes/index.tsx` (editado)