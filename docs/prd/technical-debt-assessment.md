# Technical Debt Assessment — Final
## STAGETEK Design System V2

> **Status:** FINAL — aprovado por @qa (QA Gate: APPROVED)
> **Consolidado por:** @architect (Aria) via Brownfield Discovery Fase 8
> **Inputs:** system-architecture.md (F1) · frontend-spec.md (F3) · technical-debt-DRAFT.md (F4) · ux-specialist-review.md (F6) · qa-review.md (F7)
> **Data:** 2026-03-06

---

## 1. Resumo Executivo

| Métrica | Valor |
|---------|-------|
| Total de débitos | **51** |
| Críticos / P0 | **15** |
| Altos / P1 | **25** |
| Médios / P2 | **8** |
| Baixos / P3 | **3** |
| Cobertura de componentes | **49%** (22/45 mínimo viável) |
| Score de acessibilidade | **3/10** (WCAG 2.1 AA não atendido) |
| Testes existentes | **0/22** componentes |
| Storybook stories | **1/22** (Icon apenas) |
| Esforço total estimado | **~319.5h** |

**Diagnóstico:** O projeto tem fundação conceitual sólida (tokens bem estruturados, TypeScript strict, atomic design como intenção) mas execução incompleta em todas as camadas críticas. A library é atualmente **não publicável** (sem dist/) e **não adotável** (WCAG 3/10, zero testes, overlays inacessíveis). A abordagem correta é refoundation progressiva, não reescrita.

---

## 2. Débitos P0 — Bloqueadores (15 itens · ~108h)

*Impedem qualquer adoção ou publicação. Devem ser resolvidos antes de qualquer outra iniciativa.*

### 2.1 Infraestrutura de Build

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| **QA-001** | **`vite.config.ts` ausente** — Vite executa em modo app, não library. `npm run build` geraria output incompatível com `package.json` (`main`/`module`/`types`). Sem este arquivo, a library nunca foi construída corretamente. | CRÍTICO | 3h |
| **TD-003** | **`dist/` não gerada** — Consequência de QA-001. Package inutilizável por consumidores (`"main": "dist/index.js"` aponta para arquivo inexistente). | CRÍTICO | 2h |
| **TD-001** | **Zero testes** — Jest instalado, `@testing-library/react` configurado, 0 arquivos `.test.tsx` criados. | CRÍTICO | 40h |
| **QA-002** | **`jest.config.ts` ausente + `ts-jest` faltando** — `npm test` falha imediatamente. Jest não tem configuração para transformar TypeScript, ambiente jsdom ou setupFiles. `ts-jest` não está em devDependencies. | ALTO | 1h |
| **TD-002** | **Storybook 1/22 stories** — 21 componentes sem documentação visual. Adoção por times é inviável. | CRÍTICO | 20h |

### 2.2 Acessibilidade Crítica

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| **UX-007** | **WCAG 2.1 AA não atendido** — 7 critérios falhando. Score 3/10. Bloqueador legal/regulatório para qualquer produto enterprise. | CRÍTICO | 40h |
| **UX-003** | **Modal completamente inacessível** — sem `role="dialog"`, sem focus trap, sem Escape key, sem `aria-labelledby`. Viola WCAG 4.1.2 e 2.1.1. | CRÍTICO | 8h |
| **UX-005** | **FormField `id=''` por padrão** — associação label/input quebrada. Todos os FormFields são inacessíveis out-of-the-box. Viola WCAG 1.3.1. | CRÍTICO | 2h |
| **UX-002** | **Input sem `aria-invalid`** — erro de validação não anunciado para screen readers. Viola WCAG 4.1.3. | CRÍTICO | 1h |
| **UX-001** | **Button sem `type="button"`** — submissões acidentais de formulário em contextos aninhados. | ALTO | 0.5h |

### 2.3 Componentes Críticos Faltando

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| **BF-006** | **Sem Radix UI** — Overlays (Modal, Dropdown, Toast, Tooltip) precisam ser refeitos. Radix UI é pré-requisito para acessibilidade garantida. Licença MIT, tree-shakeable, unstyled. | CRÍTICO | 24h |
| **BF-004a** | **Select/Combobox ausente** — Nenhum formulário com seleção é possível. | CRÍTICO | 8h |
| **BF-004b** | **Checkbox/Radio ausentes** — Primitivos de formulário essenciais. | CRÍTICO | 6h |
| **BF-004c** | **Textarea ausente** — Texto longo sem alternativa. | CRÍTICO | 3h |
| **BF-004g** | **Alert/Banner ausente** — Mensagens de sistema (erro, sucesso, warning) sem canal global. Essencial para UX de qualquer produto. *(Elevado de P1 por @ux-design-expert)* | ALTO | 3h |

**Subtotal P0: ~161.5h** *(incluindo 40h testes + 20h Storybook como estimativas de onda 1)*

> **Dependência crítica:** QA-001 (`vite.config`) deve ser implementado ANTES de TD-003. BF-006 (Radix UI) deve ser instalado ANTES de UX-003, BF-004a, BF-004b.

---

## 3. Débitos P1 — Alta Prioridade (25 itens · ~155h)

*Impactam qualidade e confiabilidade. Devem ser resolvidos no ciclo seguinte ao P0.*

### 3.1 Código e Arquitetura

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| TD-004 | **CSS inconsistente** — 3 atoms usam CSS Modules, 19 usam CSS plain. Dois sistemas paralelos sem decisão arquitetural. | ALTO | 8h |
| TD-005 | **Bug `src/styles/index.css`** — importa `.module.css` via `@import` CSS (inválido, não funciona). | ALTO | 1h |
| TD-007 | **`src/tokens/`, `src/utils/`, `src/hooks/` vazios** — estrutura declarada sem implementação. | ALTO | 2h |
| TD-009 | **Sem `clsx`/CVA** — string concatenation manual para classes CSS. CVA (Class Variance Authority) eliminaria este padrão. | MÉDIO | 8h |
| QA-003 | **React em `dependencies` E `peerDependencies`** — risco de dual React instance em projetos consumidores, causando erro fatal em Hooks. Correção: remover de `dependencies`. | ALTO | 0.5h |

### 3.2 UX e Acessibilidade

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| UX-006 | **FormField passa erro como `className`** em vez de prop `error` do Input — API inconsistente. | ALTO | 1h |
| UX-004 | **Toast sem auto-dismiss e sem posicionamento** — comportamento esperado não implementado. | ALTO | 4h |
| UX-010 | **Dark mode prometido, inexistente** — `showThemeToggle` prop no Header sem implementação real. | ALTO | 16h |
| UX-011 | **Library não é responsiva** — breakpoints definidos em tokens, nenhum componente os usa. | ALTO | 20h |
| UX-009 | **Fontes de marca sem `@font-face`** — Artpast, Microgramma e Proxima Nova fazem fallback silencioso para Arial. Identidade visual quebrada. | ALTO | 4h |

### 3.3 Componentes — Problemas Identificados

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| UX-NAV-01 | **Navigation** — `key={index}`, `href='#'` fallback, sem `aria-current="page"`, sem mobile menu. | MÉDIO | 6h |
| UX-DT-01 | **DataTable** — sem `aria-sort`, sem paginação, sem responsividade, `data: Record<string, any>[]`. | ALTO | 12h |
| UX-DT-02 | **DataTable sort inacessível por teclado** — `<th>` com `onClick` mas sem `tabIndex={0}` e sem `onKeyDown`. Viola WCAG 2.1.1. *(Novo: @ux-design-expert)* | ALTO | 2h |
| UX-HDR-01 | **Header** — sem mobile menu, sem skip navigation link (WCAG 2.4.1). | MÉDIO | 8h |
| UX-HDR-02 | **Header emoji 🌙 sem `aria-label`** — lido como "waning crescent moon" por screen readers. Viola WCAG 1.1.1. *(Novo: @ux-design-expert)* | ALTO | 0.5h |

### 3.4 Design System — Arquitetura

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| BF-001a | **Modal classificado como Atom** — é um Organism (overlay + dialog + behavior + Radix). Sem import circular — todos imports inter-layer são relativos. | ALTO | 2h |
| BF-003 | **Templates layer ausente** — nenhuma estrutura de layout de página no sistema. | ALTO | 20h |
| BF-005 | **Token architecture flat (1 camada)** — falta sistema primitivo → semântico → componente. | ALTO | 16h |
| BF-007 | **String concatenation de classes** — adotar CVA (Class Variance Authority). | MÉDIO | 8h |
| BF-011 | **DataTable `Record<string, any>`** — perda total de type-safety. | ALTO | 4h |
| BF-012 | **Fontes sem WOFF2 bundled** — identidade visual quebrada silenciosamente. | ALTO | 6h |

### 3.5 Componentes Faltando — Prioridade Alta

| ID | Componente | Esforço |
|----|-----------|---------|
| BF-004d | Switch / Toggle | 4h |
| BF-004e | Tooltip | 6h |
| BF-004f | Skeleton Loader | 4h |
| BF-004h | Drawer / Sidebar | 8h |

---

## 4. Débitos P2 — Média Prioridade (8 itens · ~56h)

*Melhorias importantes. Resolver após estabilização P0+P1.*

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| BF-001b | Card classificado como Atom — é Molecule | MÉDIO | 1h |
| BF-001c | Toast classificado como Atom — é Molecule | MÉDIO | 1h |
| BF-001d | Dropdown classificado como Atom — é Molecule | MÉDIO | 1h |
| BF-002 | ColorSwatch e ColorPalette em src/ — são showcase, mover para Storybook | MÉDIO | 2h |
| BF-008 | Cores em HEX/HSL — migrar para OKLCH | BAIXO | 8h |
| BF-009 | Sem W3C DTCG format — impossível sincronizar com Figma via Tokens Studio | MÉDIO | 8h |
| BF-010 | Sem motion tokens + `prefers-reduced-motion` nos componentes | MÉDIO | 4h |
| UX-008 | `animations.css` usa tokens neon fora do sistema STAGETEK *(Reclassificado de P1: arquivo confirmado como dead code — zero imports. Conflito é potencial, não real)* | MÉDIO | 2h |

**Componentes faltando P2:**

| ID | Componente | Esforço |
|----|-----------|---------|
| BF-004i | Popover | 6h |
| BF-004j | Avatar | 2h |
| BF-004k | Tag / Chip | 3h |
| BF-004l | Progress Bar | 2h |
| BF-004m | Empty State | 3h |

*Subtotal com componentes P2: ~43h adicionais*

---

## 5. Débitos P3 — Housekeeping (3 itens · ~4h)

| ID | Débito | Esforço |
|----|--------|---------|
| TD-012 | 5 sistemas de AI config (.claude, .cursor, .codex, .gemini, .antigravity) | 1h |
| TD-013 | AGENTS.md não versionado | 0.5h |
| QA-004 | `animations.css` dead code — remover ou reintegrar na refatoração P2 | 0.5h |
| TD-008 | 13+ arquivos protótipo na raiz (não publicados — `files` field correto) | 2h |

---

## 6. Débitos Adicionais dos Componentes — Detalhes

*Encontrados em leitura direta. Associados aos débitos principais acima.*

| ID | Componente | Débito | Prioridade |
|----|-----------|--------|-----------|
| UX-NAV-02 | Navigation | `<nav>` sem `aria-label` (múltiplas navs em página) | P2 |
| UX-NAV-03 | Navigation | Suporte teclado incompleto em itens com onClick | P2 |
| UX-NAV-04 | Navigation | Sem `rel` em links externos | P3 |
| UX-DT-03 | DataTable | `key={index}` em rows — reordenação incorreta | P2 |
| UX-DT-04 | DataTable | Loading sem `aria-live="polite"` | P2 |
| UX-DT-05 | DataTable | Strings hardcoded em inglês (não localizável) | P3 |
| UX-DT-06 | DataTable | Sort icons ▲▼↕ sem `aria-label`/`aria-hidden` | P2 |
| UX-HDR-03 | Header | Button de tema renderiza sem handler quando `onThemeToggle` é undefined | P2 |
| UX-HDR-04 | Header | Sem `aria-expanded` no toggle de tema | P2 |
| UX-HDR-05 | Header | `logoAlt` default "Logo" genérico | P3 |

---

## 7. Matriz de Priorização Final

| Prioridade | Critério | Débitos | Esforço Est. |
|-----------|---------|---------|-------------|
| **P0 — Bloqueadores** | Impedem publicação/adoção | **15** | **~108h** |
| **P1 — Alta** | Qualidade e confiabilidade | **25** | **~154h** |
| **P2 — Média** | Melhorias e completude | **8 + 5 componentes** | **~99h** |
| **P3 — Housekeeping** | Organização | **3** | **~4h** |
| **Adicionais** | Sub-itens de componentes | 10 | *incluídos acima* |
| **TOTAL** | | **51** | **~365h** |

> **Nota sobre esforço:** A discrepância entre 319.5h (soma dos reviews) e 365h se deve a: (a) débitos P2 de componentes contabilizados separadamente e (b) reclassificação de UX-008. O range realista é **300–370h** dependendo de velocidade de implementação e se Radix UI é adotado antes dos overlays (acelera UX-003, BF-004a/b em ~30%).

---

## 8. Stack Alvo — V2.1 Premium

*Decisão consolidada de @architect, @ux-design-expert (Fases 4+6). Validada por @qa (Fase 7).*

```
Primitivos CSS:     CSS Custom Properties (OKLCH) — 3 camadas (primitivo → semântico → componente)
Variantes:          CVA (Class Variance Authority) + clsx
Componentes base:   Radix UI Primitives (MIT, unstyled, tree-shakeable)
Estilização:        CSS plain unificado (decisão: eliminar CSS Modules — TD-004)
Tokens sync:        W3C DTCG format → Tokens Studio → Figma
Dark mode:          [data-theme="dark"] como override + prefers-color-scheme como fallback
Motion:             Motion tokens + prefers-reduced-motion em todos os componentes
Fonts:              WOFF2 bundled em src/fonts/ + @font-face declarations
Testes:             Jest + @testing-library/react (unit) + jest-axe (a11y unit) + @axe-core/playwright (a11y e2e)
Docs:               Storybook 8 + @storybook/addon-a11y + design tokens addon
Build:              Vite 6 em library mode (ESM + CJS) — corrige QA-001 e permite tree-shaking
CI/CD:              GitHub Actions: lint → typecheck → test → build → bundlesize → storybook
```

### Radix UI — Primitivos recomendados

```
@radix-ui/react-dialog      → Modal (resolve UX-003)
@radix-ui/react-select      → Select/Combobox (BF-004a)
@radix-ui/react-checkbox    → Checkbox (BF-004b)
@radix-ui/react-radio-group → Radio Group (BF-004b)
@radix-ui/react-switch      → Switch/Toggle (BF-004d)
@radix-ui/react-tooltip     → Tooltip (BF-004e)
@radix-ui/react-popover     → Popover (BF-004i)
@radix-ui/react-toast       → Toast (refatora UX-004)
@radix-ui/react-dropdown-menu → Dropdown (BF-001d)
```

---

## 9. Roadmap de Implementação

### Sprint 1 — Infrastructure Foundation (1–2 semanas · ~15h)
*Sem este sprint, nenhum outro trabalho pode ser validado.*

1. `QA-001` — Criar `vite.config.ts` em library mode (Vite 6, ESM+CJS, CSS inline)
2. `QA-002` — Criar `jest.config.ts` + instalar `ts-jest` + configurar jsdom environment
3. `QA-003` — Remover `react`/`react-dom` de `dependencies` (manter só em `peerDependencies`)
4. `TD-003` — Executar e validar `npm run build` → dist/ gerada corretamente
5. `TD-005` — Corrigir bug `@import .module.css` em `src/styles/index.css`
6. `.github/workflows/ci.yml` — Criar pipeline CI mínimo

### Sprint 2 — Accessibility Foundation (2–3 semanas · ~58h)
*Resolve os bloqueadores WCAG P0.*

1. `BF-006` — Instalar Radix UI Primitives
2. `UX-003` — Refatorar Modal com `@radix-ui/react-dialog`
3. `UX-001` — Adicionar `type="button"` ao Button
4. `UX-002` — Implementar `aria-invalid` no Input
5. `UX-005` — Gerar `id` automaticamente no FormField
6. `UX-006` — Corrigir prop `error` no FormField
7. `UX-HDR-02` — Substituir emoji 🌙 por SVG + `aria-label="Toggle dark mode"`
8. `UX-DT-02` — Adicionar `tabIndex={0}` + `onKeyDown` nos headers de sort do DataTable
9. `BF-004a` — Implementar Select/Combobox (Radix)
10. `BF-004b` — Implementar Checkbox e Radio (Radix)
11. `BF-004c` — Implementar Textarea
12. `BF-004g` — Implementar Alert/Banner

### Sprint 3 — Testing & Documentation (2–3 semanas · ~65h)
*Garante confiabilidade antes de novos componentes.*

1. `TD-001` — Criar test suite (4 ondas: atoms → a11y → stateful → integração)
2. `TD-002` — Criar Storybook stories para todos os 22 componentes existentes
3. Integrar `jest-axe` em todos os componentes
4. Configurar `@axe-core/playwright` para nightly

### Sprint 4 — Design System Architecture (2–3 semanas · ~55h)
*Refoundation do sistema de tokens e organização.*

1. `BF-005` — Implementar 3-layer token system (primitivo → semântico → componente)
2. `TD-004` — Unificar CSS (eliminar CSS Modules, manter CSS plain)
3. `UX-010` — Implementar dark mode (`[data-theme]` + `prefers-color-scheme`)
4. `BF-001a` — Mover Modal para organisms/
5. `UX-009` / `BF-012` — WOFF2 bundled + `@font-face` declarations
6. `TD-007` — Implementar `src/tokens/`, `src/utils/`, `src/hooks/`
7. `BF-008` — Migrar cores para OKLCH

### Sprint 5 — Component Completion P1 (2–3 semanas · ~65h)
1. `BF-004d` — Switch/Toggle
2. `BF-004e` — Tooltip
3. `BF-004f` — Skeleton Loader
4. `BF-004h` — Drawer/Sidebar
5. `UX-011` — Implementar responsividade em componentes existentes
6. `BF-003` — Templates layer
7. Reclassificação hierárquica dos demais atoms

### Sprint 6 — P2 Completude (1–2 semanas)
Componentes restantes (BF-004i→m), W3C DTCG, motion tokens, animations.css refatoração.

---

## 10. Mapa de Dependências Críticas

```
QA-001 (vite.config)
  └─► TD-003 (dist/ gerada)
        └─► TD-002 (bundlesize CI)

QA-002 (jest.config)
  └─► TD-001 (0 testes → testes existentes)

BF-006 (Radix UI instalado)
  ├─► UX-003 (Modal acessível)
  ├─► BF-004a (Select — usa Radix)
  ├─► BF-004b (Checkbox/Radio — usa Radix)
  ├─► BF-004d (Switch — usa Radix)
  ├─► BF-004e (Tooltip — usa Radix)
  └─► BF-004i (Popover — usa Radix)

BF-005 (3-layer tokens)
  ├─► BF-008 (OKLCH migration)
  ├─► UX-010 (dark mode)
  └─► BF-010 (motion tokens)

BF-001a (Modal → organisms)
  └─► Não tem risco de import circular (confirmado: imports inter-layer são relativos)
```

---

## 11. Decisões Arquiteturais Confirmadas

| Decisão | Escolha | Fonte |
|---------|---------|-------|
| Overlays | Radix UI Primitives (unstyled) | @architect + @ux |
| Variantes | CVA + clsx | @architect |
| Cores | OKLCH (3 camadas) | @architect + @ux |
| Dark mode | `[data-theme]` + `prefers-color-scheme` (ambos) | @ux |
| Build tool | Vite 6 library mode | @qa (QA-001) |
| Testes a11y | jest-axe (CI) + @axe-core/playwright (nightly) | @qa |
| CSS strategy | Plain CSS unificado (eliminar CSS Modules) | @architect |
| Token sync | W3C DTCG → Figma via Tokens Studio | @ux |
| animations.css | Refatorar (remover tokens neon, manter micro-interactions) | @ux |
| Import circular | Zero risco — todos imports inter-layer são relativos | @qa (verificado) |

---

## 12. Fontes e Rastreabilidade

| Artefato | Fase | Agente | Débitos Originados |
|---------|------|--------|-------------------|
| `docs/architecture/system-architecture.md` | F1 | @architect | TD-001→013 |
| `docs/frontend/frontend-spec.md` | F3 | @ux-design-expert | UX-001→011, UX-NAV, UX-DT, UX-HDR |
| `docs/prd/technical-debt-DRAFT.md` | F4 | @architect + Brad Frost | BF-001→012, BF-004a→m |
| `docs/reviews/ux-specialist-review.md` | F6 | @ux-design-expert (Uma) | UX-NAV-02/03/04, UX-DT-02→06, UX-HDR-02→05 |
| `docs/reviews/qa-review.md` | F7 | @qa (Quinn) | QA-001→004 |

---

*Technical Debt Assessment FINAL — STAGETEK Design System V2*
*Brownfield Discovery Fase 8 | @architect (Aria) | 2026-03-06*
*Próxima fase: Fase 9 — @analyst → TECHNICAL-DEBT-REPORT.md (executive summary)*
