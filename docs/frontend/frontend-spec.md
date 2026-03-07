# STAGETEK Design System V2 — Frontend/UX Spec

> **Estado:** ATUAL — documenta padrões reais, problemas de UX e acessibilidade encontrados.
> **Gerado por:** @ux-design-expert via Brownfield Discovery Fase 3
> **Data:** 2026-03-06

---

## Change Log

| Data | Versão | Descrição | Autor |
|------|--------|-----------|-------|
| 2026-03-06 | 1.0 | Análise UX/Frontend brownfield | @ux-design-expert / Orion |

---

## 1. Inventário de Componentes com Análise UX

### 1.1 Atoms

#### Button
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Variantes | ✅ | `primary`, `outline`, `ghost` |
| Tamanhos | ✅ | `sm`, `md`, `lg` |
| Disabled state | ✅ | prop `disabled` |
| `type="button"` | ❌ FALTANDO | Sem `type` explícito → pode submeter forms acidentalmente |
| `aria-label` | ❌ FALTANDO | Buttons icon-only sem label acessível |
| Loading state | ❌ FALTANDO | Sem estado de loading/spinner |
| Focus styles | 🔶 NÃO VERIFICADO | Depende do CSS |

**Débito UX-001:** `Button` sem `type="button"` padrão — dentro de `<form>`, o comportamento padrão é `type="submit"`, o que pode causar submissões acidentais.

---

#### Input
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Tipos | ✅ | `text`, `password`, `email`, `number` |
| Estado de erro | 🔶 PARCIAL | Prop `error: boolean`, mas sem mensagem de erro embutida |
| `aria-invalid` | ❌ FALTANDO | `error=true` não propaga `aria-invalid="true"` |
| `aria-describedby` | ❌ FALTANDO | Sem linkagem com mensagem de erro |
| `required` | ❌ FALTANDO | Sem prop `required` → não indica obrigatoriedade |
| Label associada | 🔶 VIA FORMFIELD | Input sozinho não garante Label |
| Tipos faltantes | ⚠️ | Sem `tel`, `url`, `search`, `date` |

**Débito UX-002:** `Input` com `error=true` não define `aria-invalid="true"` → leitores de tela não anunciam estado de erro.

---

#### Modal
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Fecha ao clicar fora | ✅ | `onClick={onClose}` no overlay |
| Scroll lock | ✅ | `document.body.style.overflow = 'hidden'` |
| `role="dialog"` | ❌ FALTANDO | Sem role semântico |
| `aria-modal="true"` | ❌ FALTANDO | Screen readers não reconhecem como modal |
| `aria-labelledby` | ❌ FALTANDO | Título não associado ao dialog |
| Fechar com Escape | ❌ FALTANDO | Sem `keydown` handler para tecla Escape |
| Focus trap | ❌ FALTANDO | Tab pode sair do modal para o conteúdo de fundo |
| Close button `aria-label` | ❌ FALTANDO | `×` sem label legível por screen reader |
| Animação entrada/saída | ❌ FALTANDO | Aparece/desaparece sem transição |

**Débito UX-003 (CRÍTICO):** Modal sem `role="dialog"`, sem focus trap, sem Escape key → falha grave de acessibilidade. Usuários de teclado e screen reader não conseguem usar o Modal.

---

#### Toast
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| `role="alert"` | ✅ | Correto para live regions |
| Variantes | ✅ | `success`, `error`, `warning`, `info` |
| Auto-dismiss | ❌ FALTANDO | Sem timeout automático |
| Posicionamento | ❌ FALTANDO | Sem sistema de stack/positioning |
| Animação | ❌ FALTANDO | Sem slide-in/fade-out |
| `aria-live` | 🔶 IMPLÍCITO | `role="alert"` implica `aria-live="assertive"` |

**Débito UX-004:** Toast sem auto-dismiss e sem sistema de posicionamento — o consumidor precisa implementar tudo manualmente.

---

#### Badge, Label, LoadingSpinner, Card, Dropdown, Icon

Não lidos em detalhe. Padrão geral observado na codebase:
- Sem `aria-label` em componentes icon-only
- CSS plain sem estados de foco visíveis confirmados
- `Dropdown` sem `aria-expanded`, `aria-haspopup`

---

### 1.2 Molecules

#### FormField
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Label + Input linked | 🔶 CONDICIONAL | Funciona apenas se `id` for passado |
| `id` default | ❌ BUG | Default `id = ''` → `<label for="">` não associa nada |
| Mensagem de erro | ✅ | `<span>` com texto de erro |
| `required` visual | 🔶 PARCIAL | Prop existe mas depende do CSS do Label |
| Conflito de props | ⚠️ | Passa `error` como className ao Input, não como prop `error` |

**Débito UX-005 (BUG):** `FormField` com `id=''` default → associação label/input quebrada quando consumidor não passa `id`. Deve ser obrigatório ou auto-gerado.

**Débito UX-006 (BUG):** FormField passa `error ? 'error' : ''` como `className` ao Input em vez de usar a prop `error: boolean` do Input — o estado de erro visual do Input não é ativado corretamente via FormField.

---

#### Navigation
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Horizontal/Vertical | ✅ | via prop `variant` |
| `<nav>` semântico | ✅ | Elemento `<nav>` correto |
| `key={index}` | ⚠️ ANTI-PATTERN | Chave de lista por índice, não por valor único |
| `href='#'` fallback | ⚠️ UX RUIM | Links sem href reais → problemático para SEO e a11y |
| Mobile (hamburger) | ❌ FALTANDO | Sem menu responsivo para mobile |
| `aria-current="page"` | ❌ FALTANDO | Item ativo não anunciado para screen readers |
| Keyboard navigation | 🔶 NÃO VERIFICADO | Depende do CSS e browser padrão |

---

#### Tabs, Accordion, Breadcrumb, SearchBar, Pagination, ColorSwatch

Não lidos. Débitos provavelmente similares: ausência de ARIA roles específicos para cada padrão de interação.

---

### 1.3 Organisms

#### Header
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Logo | 🔶 CONDICIONAL | Renderiza apenas se `logo` prop passado |
| `logoAlt` default | ⚠️ | Default `'Logo'` — genérico, não descritivo |
| Mobile menu | ❌ FALTANDO | Sem hamburger / drawer mobile |
| Theme toggle | 🔶 INCOMPLETO | Prop existe mas usa emoji 🌙 (falha em alguns sistemas) |
| `<header>` semântico | ✅ | Elemento correto |
| Skip navigation link | ❌ FALTANDO | Sem "skip to main content" para teclado |
| `role="banner"` | 🔶 IMPLÍCITO | `<header>` implica banner em contexto de page |

---

#### DataTable
| Aspecto | Estado | Detalhe |
|---------|--------|---------|
| Sorting | ✅ | Implementado com estado interno |
| Loading state | 🔶 PARCIAL | Mostra "Loading..." hardcoded em inglês |
| Empty state | 🔶 PARCIAL | Mostra "No data available" hardcoded em inglês |
| `aria-sort` | ❌ FALTANDO | Headers sortáveis sem atributo aria-sort |
| `role="button"` em th | ❌ FALTANDO | `<th>` clicável sem semântica de botão |
| `key={index}` em rows | ⚠️ | Anti-pattern: deveria usar ID de dado |
| `Record<string, any>` | ⚠️ | Tipagem fraca — perde type-safety nos dados |
| Paginação integrada | ❌ FALTANDO | Sem integração com Pagination molecule |
| Responsividade | ❌ FALTANDO | Sem scroll horizontal em mobile |
| Seleção de linhas | ❌ FALTANDO | Sem checkbox de seleção |

---

## 2. Acessibilidade — Auditoria Geral

### Score Estimado: 3/10 (CRÍTICO)

| Critério WCAG 2.1 AA | Estado | Componentes Afetados |
|---------------------|--------|----------------------|
| 1.1.1 Non-text Content | ❌ | Icon, Button icon-only, logo Header |
| 1.3.1 Info and Relationships | ❌ | Modal, DataTable, Navigation |
| 1.3.2 Meaningful Sequence | 🔶 | — |
| 2.1.1 Keyboard | ❌ | Modal (sem trap), Dropdown |
| 2.1.2 No Keyboard Trap | ❌ | Modal (sem trap = usuário pode ficar preso fora) |
| 2.4.3 Focus Order | ❌ | Modal sem focus management |
| 2.4.4 Link Purpose | ⚠️ | Navigation com `href='#'` |
| 3.3.1 Error Identification | ❌ | Input sem `aria-invalid` |
| 3.3.2 Labels or Instructions | 🔶 | FormField com id bug |
| 4.1.2 Name, Role, Value | ❌ | Modal, DataTable, Navigation |

**Débito UX-007 (CRÍTICO):** Biblioteca não atende WCAG 2.1 AA em múltiplos critérios fundamentais. Impede uso em contextos corporativos que exigem acessibilidade.

---

## 3. Design System — Consistência Visual

### 3.1 Tokens Duplicados / Conflitantes

**Problema crítico:** `animations.css` define um segundo sistema de tokens **completamente diferente** do sistema oficial em `tokens.css`:

```css
/* animations.css — tokens NÃO STAGETEK */
--neon-red: #ff0040;       /* ≠ --stagetek-red-primary: #e90101 */
--neon-blue: #00d4ff;
--neon-purple: #b028ff;
--cyber-black: #0a0a0f;    /* ≠ --stagetek-black: #000000 */
```

**Débito UX-008:** Dois sistemas de design tokens paralelos com valores conflitantes. O sistema "cyberpunk" de `animations.css` contradiz a identidade de marca STAGETEK definida em `tokens.css`.

---

### 3.2 CSS Naming Inconsistente

| Padrão | Componentes | Exemplo |
|--------|------------|---------|
| `stagetek-{component}__element` | Modal, Navigation, Toast, DataTable, Header | `stagetek-modal__header` |
| Classes genéricas via CSS Modules | Button, Input, Card | `.btn`, `.btn-primary` |
| Classes genéricas plain | Badge | `.stagetek-badge` |

Três convenções de naming coexistindo sem regra documentada.

---

### 3.3 Fontes de Marca

**Todas as fontes de marca são referencias externas sem `@font-face`:**

| Fonte | Referenciada em | `@font-face` | Arquivo incluído |
|-------|----------------|--------------|-----------------|
| Artpast | `tokens.css` | ❌ | ❌ |
| Microgramma Extended Bold | `tokens.css` | ❌ | ❌ |
| Proxima Nova | `tokens.css`, `styles/index.css` | ❌ | ❌ |
| Nextra | `tokens.css` | ❌ | ❌ |

**Débito UX-009 (ALTO):** Consumidores da library vão ver fallbacks (`Arial Black`, `Arial`) silenciosamente se não tiverem as fontes instaladas. Identidade visual quebrada por padrão.

---

### 3.4 Dark Mode

- `Header` tem props `showThemeToggle` e `onThemeToggle` — **interface definida mas sem implementação**
- `dark-mode.js` existe na raiz — arquivo avulso, não integrado ao design system React
- Sem `prefers-color-scheme` media query nos tokens
- Sem classe `.dark` ou `data-theme="dark"` nos componentes

**Débito UX-010:** Dark mode é uma promessa não entregue — props existem no Header mas sem sistema de temas por trás.

---

## 4. Responsividade

### 4.1 Estado Real

| Aspecto | Estado |
|---------|--------|
| Breakpoints definidos em CSS vars | ✅ `tokens.css` |
| Media queries em componentes React | ❌ Nenhuma encontrada |
| Mobile menu (Header) | ❌ Ausente |
| DataTable mobile scroll | ❌ Ausente |
| Grid responsivo | 🔶 Apenas em `tokens.css` utilitários |

**Débito UX-011:** Design tokens têm breakpoints definidos mas NENHUM componente React os implementa. A library não é responsiva em nível de componente.

---

## 5. Componentes Ausentes (Gaps de Cobertura)

Componentes necessários para uma library corporativa que não existem:

| Componente | Prioridade | Impacto |
|-----------|-----------|---------|
| Select / Combobox | ALTA | Essencial em formulários |
| Checkbox / Radio | ALTA | Essencial em formulários |
| Tooltip | ALTA | Contexto e ajuda ao usuário |
| Alert / Banner | MÉDIA | Feedback de sistema |
| DatePicker | MÉDIA | Formulários de data |
| FileUpload | MÉDIA | Upload de arquivos |
| Skeleton Loader | MÉDIA | Loading states melhores |
| Stepper / Wizard | BAIXA | Fluxos multi-etapa |
| Progress Bar | BAIXA | Feedback de progresso |

---

## 6. Recomendações Priorizadas

### P0 — Bloqueadores (resolver antes de qualquer adoção)

1. **Modal acessível** — `role="dialog"`, focus trap, Escape key (Débito UX-003)
2. **Input `aria-invalid`** — propagar estado de erro para screen readers (Débito UX-002)
3. **FormField `id` obrigatório** — ou auto-gerado com `useId()` (Débito UX-005/006)
4. **Button `type="button"`** — evitar submissões acidentais (Débito UX-001)

### P1 — Alta Prioridade

5. **Fontes com `@font-face`** — distribuir ou documentar dependência (Débito UX-009)
6. **Tokens CSS unificados** — remover sistema "cyberpunk" de `animations.css` (Débito UX-008)
7. **DataTable `aria-sort`** — sortable columns acessíveis (TD implícito)
8. **Navigation `aria-current="page"`** — item ativo anunciado (débito nav)

### P2 — Média Prioridade

9. **Dark mode com CSS vars** — `[data-theme="dark"]` em tokens
10. **Mobile header** — hamburger menu
11. **Toast auto-dismiss + positioning** — sistema completo
12. **DataTable responsivo** — scroll horizontal em mobile

---

## 7. Padrões Positivos Observados

- Tokens CSS bem estruturados e semânticos em `tokens.css` ✅
- `Toast` com `role="alert"` correto ✅
- `FormField` como composição de Label + Input ✅
- Nomenclatura de variantes consistente (`primary/outline/ghost`, `sm/md/lg`) ✅
- TypeScript interfaces exportadas em todos componentes ✅
- BEM-like naming com prefixo `stagetek-` na maioria dos componentes ✅

---

*Documento gerado automaticamente — Brownfield Discovery Fase 3*
*STAGETEK Design System V2 | @ux-design-expert via aiox-master*
