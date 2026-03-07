# Technical Debt Assessment — DRAFT
## STAGETEK Design System V2
### Para Revisão dos Especialistas

> **Status:** DRAFT — pendente validação de @ux-design-expert e @qa
> **Gerado por:** @architect via Brownfield Discovery Fase 4
> **Inputs:** system-architecture.md (Fase 1) + frontend-spec.md (Fase 3) + Brad Frost Review
> **Data:** 2026-03-06

---

## Resumo Executivo (Preliminar)

| Métrica | Valor |
|---------|-------|
| Total de débitos identificados | **35** |
| Críticos | **8** |
| Altos | **14** |
| Médios | **9** |
| Baixos | **4** |
| Cobertura de componentes | **49%** (22/45 mínimo viável) |
| Score de acessibilidade | **3/10** (WCAG 2.1 AA não atendido) |
| Testes existentes | **0/22** componentes |
| Storybook stories | **1/22** componentes |

---

## 1. Débitos de Sistema
*Fonte: docs/architecture/system-architecture.md (Fase 1)*

### 1.1 Infraestrutura de Build

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| TD-001 | **Zero testes** — Jest + Testing Library instalados, 0 arquivos `.test.tsx` criados | CRÍTICO | 40h | P0 |
| TD-002 | **Storybook sem stories** — 1/22 componentes documentados | CRÍTICO | 20h | P0 |
| TD-003 | **dist/ não gerada** — build nunca executado, package inutilizável | CRÍTICO | 2h | P0 |
| TD-010 | **Vite 4** — desatualizado (Vite 6 disponível), vulnerabilidades potenciais | MÉDIO | 4h | P2 |
| TD-011 | **1 único commit** — histórico zero, rollback impossível | MÉDIO | 1h | P2 |

### 1.2 Estrutura de Código

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| TD-004 | **CSS inconsistente** — 3 atoms usam CSS Modules, 19 componentes usam CSS plain — 2 sistemas paralelos | ALTO | 8h | P1 |
| TD-005 | **Bug `src/styles/index.css`** — importa `.module.css` via `@import` CSS (inválido) | ALTO | 1h | P1 |
| TD-007 | **`src/tokens/`, `src/utils/`, `src/hooks/` vazios** — estrutura declarada sem implementação | ALTO | 2h | P1 |
| TD-008 | **13+ arquivos protótipo na raiz** — dashboard-crm.html, dev-showcase.html, etc. | MÉDIO | 2h | P2 |
| TD-009 | **Sem `clsx`/CVA** — string concatenation para classes CSS | MÉDIO | 8h | P1 |
| TD-012 | **5 sistemas de AI config** — .claude, .cursor, .codex, .gemini, .antigravity | BAIXO | 1h | P3 |
| TD-013 | **AGENTS.md não versionado** | BAIXO | 0.5h | P3 |

---

## 2. Débitos de Frontend/UX
*Fonte: docs/frontend/frontend-spec.md (Fase 3)*
*⚠️ PENDENTE: Validação adicional de @ux-design-expert (Fase 6)*

### 2.1 Acessibilidade — Bloqueadores Críticos

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| UX-003 | **Modal inacessível** — sem `role="dialog"`, sem focus trap, sem Escape key, sem `aria-labelledby` | CRÍTICO | 8h | P0 |
| UX-002 | **Input sem `aria-invalid`** — erro não anunciado para screen readers | CRÍTICO | 1h | P0 |
| UX-005 | **FormField `id=''` bug** — associação label/input quebrada por padrão | CRÍTICO | 2h | P0 |
| UX-001 | **Button sem `type="button"`** — submissões acidentais em forms | ALTO | 0.5h | P0 |
| UX-006 | **FormField passa erro como className** em vez de prop `error` do Input | ALTO | 1h | P1 |
| UX-007 | **WCAG 2.1 AA não atendido** — 7 critérios falhando (score 3/10) | CRÍTICO | 40h | P0 |

### 2.2 UX Incompleto

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| UX-004 | **Toast sem auto-dismiss e sem sistema de posicionamento** | ALTO | 4h | P1 |
| UX-010 | **Dark mode prometido, inexistente** — props no Header, nenhuma implementação | ALTO | 16h | P1 |
| UX-011 | **Library não é responsiva** — breakpoints definidos em tokens, nenhum componente implementa | ALTO | 20h | P1 |
| UX-008 | **2 sistemas de tokens conflitantes** — tokens.css (STAGETEK) vs animations.css (cyberpunk) | ALTO | 2h | P1 |
| UX-009 | **Fontes de marca sem @font-face** — fallback silencioso para Arial | ALTO | 4h | P1 |

### 2.3 Componentes com Problemas

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| UX-NAV | **Navigation** — `key={index}`, `href='#'` fallback, sem `aria-current="page"`, sem mobile | MÉDIO | 6h | P1 |
| UX-DT | **DataTable** — sem `aria-sort`, sem paginação integrada, sem responsividade, tipagem `any` | ALTO | 12h | P1 |
| UX-HDR | **Header** — sem mobile menu, emoji como ícone de tema, sem skip navigation | MÉDIO | 8h | P1 |

---

## 3. Débitos de Arquitetura de Design System
*Fonte: Brad Frost Review (Design System Architect)*
*⚠️ PENDENTE: Validação adicional de @ux-design-expert (Fase 6)*

### 3.1 Hierarquia Atomic Design — Misclassificações

| ID | Débito | Componente Afetado | Severidade | Esforço Est. | Prioridade |
|----|--------|--------------------|-----------|--------------|-----------|
| BF-001a | **Modal classificado como Atom** — é um Organism (overlay + dialog + behavior) | Modal | ALTO | 2h (mover) | P1 |
| BF-001b | **Card classificado como Atom** — é uma Molecule (container pattern) | Card | MÉDIO | 1h (mover) | P2 |
| BF-001c | **Toast classificado como Atom** — é uma Molecule (tem variants + behavior) | Toast | MÉDIO | 1h (mover) | P2 |
| BF-001d | **Dropdown classificado como Atom** — é uma Molecule (trigger + list) | Dropdown | MÉDIO | 1h (mover) | P2 |
| BF-002 | **ColorSwatch e ColorPalette em `src/`** — são docs/showcase, não componentes de produção | ColorSwatch, ColorPalette | MÉDIO | 2h (mover para Storybook) | P2 |
| BF-003 | **Templates layer completamente ausente** — nenhuma estrutura de layout de página | — | ALTO | 20h | P1 |

### 3.2 Token Architecture

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| BF-005 | **Token architecture flat (1 camada)** — falta sistema primitivo → semântico → componente | ALTO | 16h | P1 |
| BF-008 | **Cores em HEX/HSL** — migrar para OKLCH para uniformidade perceptual e dark mode | BAIXO | 8h | P2 |
| BF-009 | **Sem W3C DTCG format** — impossível sincronizar tokens com Figma via Tokens Studio | MÉDIO | 8h | P2 |
| BF-010 | **Sem motion tokens + `prefers-reduced-motion`** — animações não respeitam preferências de sistema | MÉDIO | 4h | P2 |

### 3.3 Qualidade de Implementação

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| BF-006 | **Sem Radix UI** — overlays (Modal, Dropdown, Toast, Tooltip) precisam ser refeitos para acessibilidade | CRÍTICO | 24h | P0 |
| BF-007 | **String concatenation de classes** — adotar CVA (Class Variance Authority) | MÉDIO | 8h | P1 |
| BF-011 | **DataTable com `Record<string, any>`** — perda total de type-safety | ALTO | 4h | P1 |
| BF-012 | **Fontes sem WOFF2 bundled e sem docs** — identidade visual quebrada silenciosamente | ALTO | 6h | P1 |

### 3.4 Gaps de Cobertura (23 componentes críticos faltando)

| ID | Débito | Severidade | Esforço Est. | Prioridade |
|----|--------|-----------|--------------|-----------|
| BF-004a | **Select / Combobox ausente** — essencial para qualquer formulário | CRÍTICO | 8h | P0 |
| BF-004b | **Checkbox / Radio ausentes** — essencial para qualquer formulário | CRÍTICO | 6h | P0 |
| BF-004c | **Textarea ausente** — texto longo sem alternativa | CRÍTICO | 3h | P0 |
| BF-004d | **Switch / Toggle ausente** | ALTO | 4h | P1 |
| BF-004e | **Tooltip ausente** — contexto e ajuda ao usuário | ALTO | 6h | P1 |
| BF-004f | **Skeleton Loader ausente** — loading states primitivos | ALTO | 4h | P1 |
| BF-004g | **Alert / Banner ausente** — mensagens persistentes de sistema | ALTO | 3h | P1 |
| BF-004h | **Drawer / Sidebar ausente** — mobile nav, painéis laterais | ALTO | 8h | P1 |
| BF-004i | **Popover ausente** — alternativa leve ao Modal | MÉDIO | 6h | P2 |
| BF-004j | **Avatar ausente** | MÉDIO | 2h | P2 |
| BF-004k | **Tag / Chip ausente** — labels removíveis, filtros | MÉDIO | 3h | P2 |
| BF-004l | **Progress Bar ausente** | MÉDIO | 2h | P2 |
| BF-004m | **Empty State ausente** | MÉDIO | 3h | P2 |

---

## 4. Matriz de Priorização Preliminar

| Prioridade | Critério | Débitos | Esforço Total Est. |
|-----------|---------|---------|-------------------|
| **P0 — Bloqueadores** | Impedem qualquer adoção | 8 | ~95h |
| **P1 — Alta** | Impactam qualidade/confiabilidade | 18 | ~150h |
| **P2 — Média** | Melhorias importantes | 8 | ~55h |
| **P3 — Baixa** | Housekeeping | 4 | ~4h |
| **TOTAL** | | **35** | **~304h** |

---

## 5. Perguntas para Especialistas

### Para @ux-design-expert (Fase 6):

1. Os 13 gaps de componentes (BF-004a→m) estão corretamente priorizados? Quais são realmente P0 vs P1?
2. A adoção do **Radix UI** como foundation para overlays é viável dado o contexto STAGETEK (licença MIT, bundle size, React compatibility)?
3. O **dark mode** deve usar `[data-theme="dark"]` em CSS vars ou `prefers-color-scheme` automático? Ou os dois?
4. Validar débitos UX-NAV, UX-DT e UX-HDR com leitura direta dos componentes (não lidos em detalhe na Fase 3).
5. O sistema de animações "cyberpunk" em `animations.css` deve ser **removido** ou **refatorado** para usar tokens STAGETEK?

### Para @qa (Fase 7):

1. Com 0/22 testes e WCAG 3/10, qual ordem de criação de testes maximiza confiança com menor esforço?
2. Faz sentido adotar **Playwright para testes de acessibilidade** (`@axe-core/playwright`) em vez de testes unitários manuais de ARIA?
3. O débito TD-003 (dist/ não gerada) implica que o **CI/CD precisa ser criado do zero** — qual é o escopo mínimo?
4. Validar se a **misclassificação hierárquica** (BF-001a→d) gera problemas de import circular ao mover componentes.
5. Identificar gaps no assessment que não foram cobertos pelos especialistas de sistema e UX.

---

## 6. Recomendação Arquitetural Preliminar (Brad Frost + Orion)

**Abordagem recomendada: Refoundation progressiva, não reescrita.**

O projeto tem fundação sólida (tokens bem estruturados, TypeScript strict, atomic design como intenção). Os problemas são de execução, não de arquitetura conceitual.

**Stack alvo para V2.1 (premium):**

```
Primitivos:       CSS Custom Properties (OKLCH) — 3 camadas
Variantes:        CVA (Class Variance Authority) + clsx
Componentes base: Radix UI (acessibilidade garantida)
Estilização:      CSS plain/modules unificado (decisão a confirmar com @ux)
Tokens sync:      W3C DTCG format → Tokens Studio → Figma
Dark mode:        [data-theme="dark"] em CSS vars
Motion:           motion tokens + prefers-reduced-motion
Fonts:            WOFF2 bundled em src/fonts/ + @font-face declarations
Testes:           Jest + Testing Library (unit) + @axe-core (a11y)
Docs:             Storybook 8 + design tokens addon
```

---

*Documento DRAFT — aguardando validação dos especialistas nas Fases 6 e 7*
*Brownfield Discovery Fase 4 | @architect via aiox-master | 2026-03-06*
