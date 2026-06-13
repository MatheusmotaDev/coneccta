# CONECCTA — Design System
## design.md

**CLASSIFICAÇÃO:** Confidencial — Uso Interno
**STATUS:** Living Document — Versão 1.0

---

## 0. Filosofia de Design

O CONECCTA vive na tensão entre **velocidade técnica** (Persona Dev/Tech Lead) e **clareza executiva** (Persona Gestor/CEO). O sistema visual precisa parecer rápido mesmo antes de qualquer interação, e parecer confiável o suficiente para um painel de auditoria LGPD.

**Princípio central: "Densidade Calma"** — a interface comporta alta densidade de informação (tabelas, métricas, Kanban, Gantt) sem gerar ruído visual. Isso é alcançado através de:
- Hierarquia tipográfica rígida (poucas variações, mas muito consistentes);
- Cor usada como **sinal**, nunca como decoração — cada cor tem significado funcional fixo;
- Espaçamento generoso em torno de blocos de dados densos, compensando a densidade interna;
- Zero gradientes, zero sombras dramáticas, zero ilustrações decorativas.

**O que o CONECCTA NÃO é:**
- Não é "fofo" (sem ícones arredondados exagerados, sem mascotes);
- Não é maximalista (sem cards empilhados com múltiplas sombras e bordas coloridas);
- Não é genérico "dark mode SaaS com gradiente roxo/azul".

**Assinatura visual:** o **indicador de estado granular** — um sistema de pequenos marcadores quadrados (não círculos, não pills arredondados) que representam status de tarefas, prioridade e saúde de projeto, reutilizado consistentemente em Kanban, tabelas, dashboards e badges. É o elemento que torna o produto reconhecível em qualquer tela.

---

## 1. Paleta de Cores

### 1.1 Cores de Base (Neutros)

A interface principal opera em **modo claro como padrão**, com modo escuro como alternativa de primeira classe (não "invertido automaticamente" — paleta dedicada).

| Token | Hex | Uso |
|---|---|---|
| `--surface-base` | `#FAFAF8` | Fundo principal da aplicação (branco levemente quebrado, reduz fadiga visual) |
| `--surface-raised` | `#FFFFFF` | Cards, modais, painéis elevados |
| `--surface-sunken` | `#F0EFEC` | Áreas de input, código, blocos de citação |
| `--border-subtle` | `#E4E2DD` | Divisores, bordas de tabela |
| `--border-default` | `#D1CEC7` | Bordas de inputs, cards |
| `--text-primary` | `#1A1917` | Texto principal — quase preto, leve tom quente |
| `--text-secondary` | `#6B6862` | Texto auxiliar, labels, metadados |
| `--text-tertiary` | `#A8A49C` | Placeholders, texto desabilitado |

### 1.2 Cor de Marca

| Token | Hex | Uso |
|---|---|---|
| `--brand-primary` | `#1E3A5F` | Azul-marinho profundo — cor de marca principal. Usado em CTAs primários, logotipo, elementos de navegação ativa |
| `--brand-primary-hover` | `#152A47` | Estado hover de elementos com `--brand-primary` |
| `--brand-accent` | `#FF6B35` | Laranja-coral — único acento "quente" do sistema. Reservado para o indicador de "Aha moment", notificações de IA preditiva, e CTAs de conversão (upgrade de plano) |

> **Justificativa:** o par azul-marinho + laranja-coral remete simultaneamente a confiabilidade institucional (azul profundo, presente em sistemas financeiros e de auditoria) e a um sinal de atenção inteligente (o laranja como "a IA está te avisando algo"). Evita o azul-claro/roxo genérico de SaaS e o verde-ácido de "dev tool".

### 1.3 Cores Semânticas de Status (Indicador Granular)

Estas cores alimentam o **sistema de marcadores quadrados** (assinatura visual) e são usadas de forma estritamente funcional — nunca para decoração.

| Token | Hex | Significado |
|---|---|---|
| `--status-backlog` | `#A8A49C` | Tarefa em backlog / não iniciada |
| `--status-progress` | `#1E3A5F` | Em andamento (azul-marinho da marca) |
| `--status-review` | `#C99A2E` | Em revisão / aguardando aprovação (dourado escuro) |
| `--status-blocked` | `#C0432B` | Bloqueado / risco identificado pela IA (vermelho-terracota) |
| `--status-done` | `#3F6B4F` | Concluído (verde-floresta, discreto) |
| `--status-ai-flag` | `#FF6B35` | Sinalização proativa de IA (usa o accent) |

### 1.4 Modo Escuro

| Token | Hex | Equivalente claro |
|---|---|---|
| `--surface-base-dark` | `#15171A` | `--surface-base` |
| `--surface-raised-dark` | `#1E2024` | `--surface-raised` |
| `--surface-sunken-dark` | `#0E0F11` | `--surface-sunken` |
| `--border-subtle-dark` | `#2A2D31` | `--border-subtle` |
| `--border-default-dark` | `#3A3E44` | `--border-default` |
| `--text-primary-dark` | `#F0EEEA` | `--text-primary` |
| `--text-secondary-dark` | `#9B9890` | `--text-secondary` |
| `--text-tertiary-dark` | `#605E59` | `--text-tertiary` |
| `--brand-primary-dark` | `#4A7BAE` | `--brand-primary` (mais claro para contraste em fundo escuro) |
| `--brand-accent-dark` | `#FF8559` | `--brand-accent` (levemente clareado) |

> As cores semânticas de status (`--status-*`) mantêm os mesmos hex no modo escuro, mas com `opacity: 0.85` aplicada nos preenchimentos sólidos para evitar excesso de saturação em fundo escuro.

---

## 2. Tipografia

### 2.1 Famílias Tipográficas

| Papel | Família | Justificativa |
|---|---|---|
| **Display** (títulos, headings de dashboard) | **Fraunces** (variável) | Serifa contemporânea com personalidade editorial — confere ao CONECCTA um tom "documento institucional", diferenciando-o do sans-serif universal de dashboards SaaS. Usada com peso e itálico moderados, nunca decorativa |
| **Corpo / UI** | **Inter** | Sans-serif neutra, alta legibilidade em densidade de dados, excelente suporte a tabelas e formulários |
| **Dados / Código / Monoespaçada** | **IBM Plex Mono** | Para IDs de tarefas, trechos de código, valores numéricos em tabelas densas — reforça a precisão técnica valorizada pela Persona Dev |

> **Risco assumido:** o uso de uma serifa de display (Fraunces) em um produto de produtividade é uma escolha deliberada contra o padrão "tudo sans-serif" do setor. Ela aparece **apenas** em títulos H1/H2 de páginas e nomes de projetos em destaque — nunca em botões, labels ou dados tabulares, onde Inter governa.

### 2.2 Escala Tipográfica

Base: `16px` (1rem). Escala modular com razão ~1.25.

| Token | Tamanho | Peso | Família | Uso |
|---|---|---|---|---|
| `--type-display-lg` | 2.5rem (40px) | 600 | Fraunces | Título de página (ex: nome do projeto) |
| `--type-display-md` | 1.75rem (28px) | 600 | Fraunces | Títulos de seção em dashboards |
| `--type-heading` | 1.25rem (20px) | 600 | Inter | Cabeçalhos de cards, modais |
| `--type-body` | 0.9375rem (15px) | 400 | Inter | Texto padrão de interface |
| `--type-body-strong` | 0.9375rem (15px) | 600 | Inter | Ênfase em texto corrido |
| `--type-label` | 0.8125rem (13px) | 500 | Inter | Labels de campo, badges, headers de tabela (uppercase, letter-spacing 0.04em) |
| `--type-caption` | 0.75rem (12px) | 400 | Inter | Metadados, timestamps, legendas |
| `--type-mono` | 0.8125rem (13px) | 400 | IBM Plex Mono | IDs, valores numéricos, snippets de código |

### 2.3 Regras de Aplicação

- **Headings nunca usam todas as maiúsculas**, exceto `--type-label` (uppercase reservado a metadados/labels);
- Line-height: `1.5` para `--type-body`, `1.2` para todos os tipos de display/heading;
- Itálico do Fraunces é permitido **apenas** para citações de IA preditiva (ex: alertas do módulo NLP), criando associação visual entre "voz da IA" e itálico serifado;
- Números em tabelas e dashboards **sempre** usam `--type-mono` com `font-variant-numeric: tabular-nums` para alinhamento vertical perfeito.

---

## 3. Sistema de Espaçamento e Grid

### 3.1 Escala de Espaçamento

Base 4px, escala geométrica suave:

| Token | Valor |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 24px |
| `--space-6` | 32px |
| `--space-7` | 48px |
| `--space-8` | 64px |
| `--space-9` | 96px |

### 3.2 Grid e Layout

- **Largura máxima de conteúdo:** 1440px (telas analíticas/dashboard precisam de largura — não restringir como blog);
- **Sidebar de navegação:** largura fixa de 240px (recolhível para 64px — apenas ícones);
- **Grid de cards/colunas Kanban:** `gap: var(--space-4)`, colunas com largura mínima de 280px;
- **Padding interno de containers:** `--space-5` (24px) como padrão para cards e painéis; `--space-4` (16px) em densidade alta (tabelas, listas compactas).

### 3.3 Border Radius

Sistema de **raio mínimo e consistente** — reforça a sensação de precisão/técnica, evitando o visual "app de consumo" excessivamente arredondado.

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 4px | Badges, indicadores de status, inputs pequenos |
| `--radius-md` | 6px | Cards, botões, inputs |
| `--radius-lg` | 8px | Modais, painéis grandes |

> **Regra:** nunca usar `border-radius` superior a 8px. Avatares são exceção (círculo, `border-radius: 50%`) — único elemento circular permitido no sistema, reforçando o contraste com o indicador quadrado de status.

---

## 4. O Indicador Granular (Elemento de Assinatura)

O **indicador granular** é um marcador quadrado de `8px × 8px` (`--radius-sm` aplicado, ou seja, levemente arredondado nos cantos — nunca círculo perfeito) preenchido com uma das cores semânticas de status (seção 1.3).

### Variações de Uso

1. **Em Kanban (cards de tarefa):** indicador no canto superior esquerdo do card, indicando status;
2. **Em tabelas:** coluna dedicada de 24px de largura, indicador centralizado;
3. **Em dashboards (Heatmap de atividade):** grade de indicadores onde a intensidade da cor (via `opacity`, de 0.2 a 1.0) representa volume de atividade — um heatmap "honesto", sem gradiente arco-íris;
4. **Como notificação de IA:** quando `--status-ai-flag` é usado, o indicador pulsa suavemente uma única vez ao aparecer (animação de 400ms, `ease-out`, escala de 0.8 → 1.0 → 1.0) — não é looping, é um "aviso único".

### Regra de Combinação

Múltiplos indicadores nunca aparecem lado a lado sem rótulo textual associado — o sistema rejeita "sopa de cores" sem contexto. Cada indicador é sempre acompanhado de um `--type-caption` ou `--type-label` que nomeia o status por extenso na primeira ocorrência em uma tela.

---

## 5. Componentes — Regras Gerais

### 5.1 Botões

| Variante | Fundo | Texto | Borda | Uso |
|---|---|---|---|---|
| Primário | `--brand-primary` | `#FFFFFF` | nenhuma | Ações principais (Criar, Salvar, Confirmar) |
| Secundário | `--surface-raised` | `--text-primary` | `--border-default` | Ações alternativas (Cancelar, Voltar) |
| Accent | `--brand-accent` | `#FFFFFF` | nenhuma | Exclusivo para CTAs de upgrade de plano e ações sugeridas pela IA |
| Destrutivo | `--surface-raised` | `--status-blocked` | `--status-blocked` | Excluir, remover — texto/borda coloridos, fundo neutro (evita "botão vermelho gigante") |
| Fantasma (ghost) | transparente | `--text-secondary` | nenhuma | Ações terciárias em toolbars, ícones |

- Altura padrão: `36px` (densidade alta) ou `40px` (formulários/onboarding);
- `border-radius: var(--radius-md)`;
- Transição: `background-color 120ms ease-out` — rápida, sem "bounce".

### 5.2 Inputs e Formulários

- Fundo `--surface-sunken`, borda `--border-default`, `border-radius: var(--radius-md)`;
- Foco: borda muda para `--brand-primary` + `box-shadow: 0 0 0 3px rgba(30, 58, 95, 0.12)` (anel de foco sutil, acessível);
- Labels sempre acima do campo, `--type-label`, `color: --text-secondary`.

### 5.3 Cards

- `background: --surface-raised`;
- `border: 1px solid --border-subtle`;
- `border-radius: var(--radius-md)`;
- **Sem `box-shadow` por padrão.** Sombra (`0 2px 8px rgba(26,25,23,0.06)`) aplicada **apenas** em estados de hover de cards arrastáveis (Kanban) e em modais — sinalizando "elevação interativa", não decoração estática.

### 5.4 Tabelas

- Header: `--surface-sunken`, `--type-label` (uppercase), `border-bottom: 1px solid --border-default`;
- Linhas zebradas **não são usadas** — divisores `1px solid --border-subtle` entre linhas são suficientes, mantendo a leveza;
- Hover de linha: `background: --surface-sunken`;
- Células numéricas: alinhadas à direita, `--type-mono`.

### 5.5 Badges e Tags

- `border-radius: var(--radius-sm)`;
- Padding: `2px 8px`;
- `--type-label`, sem uppercase em badges de texto livre (tags de projeto), uppercase em badges de status;
- Fundo: versão a 12% de opacidade da cor semântica correspondente; texto na cor sólida.

---

## 6. Modo Escuro — Regras de Adaptação

- Modo escuro não é "inversão automática" — todos os tokens têm equivalentes dedicados (seção 1.4);
- `--brand-accent` é levemente clareado (`#FF8559`) para manter contraste AA sobre fundos escuros;
- Sombras são substituídas por `border: 1px solid --border-default-dark` em elementos elevados (sombras pretas sobre fundo escuro são invisíveis/feias);
- Imagens e gráficos (Recharts/ECharts) usam paleta de status idêntica, mas com `opacity: 0.85` nos preenchimentos para reduzir vibração visual em telas OLED.

---

## 7. Motion (Animação)

Princípio: **motion é feedback, não decoração.**

| Contexto | Animação | Duração | Easing |
|---|---|---|---|
| Mudança de status (Optimistic UI) | Transição de cor do indicador granular | 150ms | `ease-out` |
| Drag-and-drop (Kanban) | Elevação do card (sombra + scale 1.02) | 100ms | `ease-out` |
| Alerta de IA (status-ai-flag) | Pulso único de escala | 400ms | `ease-out`, sem repetição |
| Abertura de modal | Fade + slide-up 8px | 180ms | `ease-out` |
| Navegação entre páginas | Sem transição de página (instantâneo) | — | — |

> **Regra de ouro:** se uma animação não comunica uma mudança de estado real (dados salvos, item movido, alerta gerado), ela não existe no CONECCTA. `prefers-reduced-motion` deve desativar todas as animações exceto a transição de cor de 150ms (considerada essencial para feedback de estado, não decorativa).

---

## 8. Iconografia

- Biblioteca: **Lucide** (linha fina, 1.5px stroke, consistente com a precisão tipográfica do Inter);
- Tamanho padrão: `16px` em contextos de UI densos, `20px` em headers de seção;
- Ícones nunca recebem fundo colorido próprio — cor do ícone segue `--text-secondary` (estado padrão) ou `--brand-primary` (estado ativo/selecionado);
- Excepcionalmente, ícones relacionados a alertas de IA podem usar `--status-ai-flag`.

---

## 9. Acessibilidade

- Contraste mínimo AA (4.5:1) para todo texto sobre fundo, validado para ambos os modos claro e escuro;
- Todos os elementos interativos possuem estado de foco visível (`outline` ou `box-shadow` conforme seção 5.2) — nunca `outline: none` sem substituto;
- Indicadores de status (seção 4) **nunca** são o único meio de transmitir informação — sempre acompanhados de texto (label ou tooltip);
- Gráficos (Recharts/ECharts) usam paletas seguras para daltonismo: as cores semânticas de status (seção 1.3) foram escolhidas para manter diferenciação em simulações de protanopia/deuteranopia (verificar `--status-progress` vs `--status-blocked` com ferramenta de simulação antes de aplicar em gráficos de linha).

---

## 10. Tokens — Resumo Consolidado (CSS Custom Properties)

```css
:root {
  /* Superfícies */
  --surface-base: #FAFAF8;
  --surface-raised: #FFFFFF;
  --surface-sunken: #F0EFEC;

  /* Bordas */
  --border-subtle: #E4E2DD;
  --border-default: #D1CEC7;

  /* Texto */
  --text-primary: #1A1917;
  --text-secondary: #6B6862;
  --text-tertiary: #A8A49C;

  /* Marca */
  --brand-primary: #1E3A5F;
  --brand-primary-hover: #152A47;
  --brand-accent: #FF6B35;

  /* Status */
  --status-backlog: #A8A49C;
  --status-progress: #1E3A5F;
  --status-review: #C99A2E;
  --status-blocked: #C0432B;
  --status-done: #3F6B4F;
  --status-ai-flag: #FF6B35;

  /* Espaçamento */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-5: 24px; --space-6: 32px;
  --space-7: 48px; --space-8: 64px; --space-9: 96px;

  /* Raio */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;

  /* Tipografia */
  --font-display: 'Fraunces', serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}

[data-theme="dark"] {
  --surface-base: #15171A;
  --surface-raised: #1E2024;
  --surface-sunken: #0E0F11;
  --border-subtle: #2A2D31;
  --border-default: #3A3E44;
  --text-primary: #F0EEEA;
  --text-secondary: #9B9890;
  --text-tertiary: #605E59;
  --brand-primary: #4A7BAE;
  --brand-accent: #FF8559;
}
```

---

*Fim do design.md — Versão 1.0. Este documento é vivo e deve ser atualizado conforme decisões visuais evoluam durante o desenvolvimento do MVP.*