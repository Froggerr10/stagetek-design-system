# EPIC: STAGETEK Design System V2.1 — Refoundation
**ID:** EPIC-V2.1
**Status:** Ready for Development
**Owner:** @pm (Morgan)
**Criado:** 2026-03-06
**Origem:** Brownfield Discovery (Fases 1–9)

---

## Visão do Epic

Transformar o `@stagetek/design-system` de uma library com fundação sólida mas execução incompleta em um produto premium, publicável e adotável — sem reescrita, via refoundation progressiva em 6 sprints.

**Objetivo:** Library instalável via npm, com WCAG 2.1 AA, cobertura de testes >80%, 45+ componentes e CI/CD automatizado.

---

## Contexto

| Métrica Atual | Meta V2.1 |
|--------------|-----------|
| Build funcional: ❌ | ✅ Dist gerada, Vite 6 library mode |
| WCAG score: 3/10 | ✅ 2.1 AA (score 8+/10) |
| Testes: 0/22 | ✅ >80% cobertura |
| Storybook: 1/22 | ✅ 22/22 stories |
| Componentes: 22/45 | ✅ 45+ componentes |
| CI/CD: inexistente | ✅ GitHub Actions automatizado |

**Débitos resolvidos:** 51 identificados no Brownfield Discovery.
**Esforço total estimado:** ~319.5h (6 sprints, ~16 semanas).

---

## Estrutura de Sprints

### Sprint 1 — Infrastructure Foundation (~15h) ⭐ CRÍTICO
**Objetivo:** Library instalável. Sem este sprint, nenhum outro trabalho pode ser validado.

| Story | Título | Esforço |
|-------|--------|---------|
| [1.1](./1.1.story.md) | Build Infrastructure: Vite 6 library mode + dist/ | 5h |
| [1.2](./1.2.story.md) | Test Infrastructure: jest.config + ts-jest | 2h |
| [1.3](./1.3.story.md) | Package Quality: React deps + CSS bug fix | 2h |
| [1.4](./1.4.story.md) | CI/CD: GitHub Actions pipeline | 3h |

**Milestone Sprint 1:** `npm install @stagetek/design-system` funciona. CI valida cada PR.

---

### Sprint 2 — Accessibility Foundation (~58h)
**Objetivo:** WCAG 2.1 AA base. Radix UI instalado. Overlays acessíveis.
**Dependência:** Sprint 1 completo.

| Story | Título | Débitos |
|-------|--------|---------|
| 2.1 | Instalar e configurar Radix UI Primitives | BF-006 |
| 2.2 | Button: type="button" + aria fixes | UX-001 |
| 2.3 | Input: aria-invalid + error states | UX-002 |
| 2.4 | FormField: id gerado + prop error | UX-005, UX-006 |
| 2.5 | Modal: refatorar com @radix-ui/react-dialog | UX-003 |
| 2.6 | Select/Combobox: novo componente Radix | BF-004a |
| 2.7 | Checkbox + Radio: novos componentes Radix | BF-004b |
| 2.8 | Textarea: novo componente acessível | BF-004c |
| 2.9 | Alert/Banner: novo componente | BF-004g |
| 2.10 | Header: aria-label, skip nav, tema toggle fix | UX-HDR-01, UX-HDR-02 |
| 2.11 | DataTable: sort acessível por teclado | UX-DT-02 |

**Milestone Sprint 2:** WCAG score ≥ 6/10. Formulários completos possíveis.

---

### Sprint 3 — Testing & Documentation (~65h)
**Objetivo:** Confiabilidade. Storybook completo. CI com coverage.
**Dependência:** Sprint 2 completo.

| Story | Título | Débitos |
|-------|--------|---------|
| 3.1 | Test Suite — Onda 1: Button, Input, Label, Badge, LoadingSpinner | TD-001 |
| 3.2 | Test Suite — Onda 2: FormField, Modal, Toast | TD-001 |
| 3.3 | Test Suite — Onda 3: DataTable, Navigation, Dropdown | TD-001 |
| 3.4 | Test Suite — Onda 4: integração + jest-axe global | TD-001 |
| 3.5 | Storybook stories — todos os 22 componentes existentes | TD-002 |
| 3.6 | Playwright + @axe-core: nightly a11y pipeline | QA setup |

**Milestone Sprint 3 (MVP da library):** `npm install` + testes >80% + Storybook completo + CI verde.

---

### Sprint 4 — Design System Architecture (~55h)
**Objetivo:** Token system 3 camadas. Dark mode. OKLCH. Fontes bundled.
**Dependência:** Sprint 3 completo.

| Story | Título | Débitos |
|-------|--------|---------|
| 4.1 | CSS Unification: eliminar CSS Modules | TD-004 |
| 4.2 | Token Architecture 3 camadas (primitivo → semântico → componente) | BF-005 |
| 4.3 | OKLCH: migrar cores do sistema | BF-008 |
| 4.4 | Dark mode: [data-theme] + prefers-color-scheme | UX-010 |
| 4.5 | Fontes: WOFF2 bundled + @font-face declarations | UX-009, BF-012 |
| 4.6 | CVA + clsx: eliminar string concatenation | TD-009, BF-007 |
| 4.7 | Reclassificação hierárquica: Modal/Card/Toast/Dropdown | BF-001a–d |
| 4.8 | Animations.css: refatorar tokens neon → STAGETEK | UX-008 |

**Milestone Sprint 4:** Design system com tokens em 3 camadas + dark mode nativo.

---

### Sprint 5 — Component Completion (~65h)
**Objetivo:** Cobertura de 45+ componentes. Responsividade. Templates layer.
**Dependência:** Sprint 4 completo.

| Story | Título | Débitos |
|-------|--------|---------|
| 5.1 | Switch/Toggle: novo componente Radix | BF-004d |
| 5.2 | Tooltip: novo componente Radix | BF-004e |
| 5.3 | Skeleton Loader: novo componente | BF-004f |
| 5.4 | Drawer/Sidebar: novo componente Radix | BF-004h |
| 5.5 | Responsividade: breakpoints em todos componentes existentes | UX-011 |
| 5.6 | Templates layer: layouts de página | BF-003 |
| 5.7 | Toast: refatorar com Radix + auto-dismiss + posicionamento | UX-004 |

**Milestone Sprint 5:** 45+ componentes. Library responsiva.

---

### Sprint 6 — Polish & DTCG (~43h)
**Objetivo:** Componentes restantes. Figma sync. Motion tokens. Housekeeping.
**Dependência:** Sprint 5 completo.

| Story | Título | Débitos |
|-------|--------|---------|
| 6.1 | Popover: novo componente Radix | BF-004i |
| 6.2 | Avatar, Tag/Chip, Progress Bar, Empty State | BF-004j–m |
| 6.3 | W3C DTCG: export tokens para Figma sync | BF-009 |
| 6.4 | Motion tokens + prefers-reduced-motion | BF-010 |
| 6.5 | DataTable: type-safe + paginação + responsivo | BF-011 |
| 6.6 | Housekeeping: prototype files, AI configs | TD-008, TD-012 |

**Milestone Sprint 6 (V2.1 completo):** 55+ componentes. Figma ↔ código sincronizados.

---

## Agentes por Sprint

| Sprint | @dev | @qa | @ux-design-expert |
|--------|------|-----|-----------------|
| Sprint 1 | Implementa | Review | — |
| Sprint 2 | Implementa | Review a11y | Guidance |
| Sprint 3 | Cria testes | Gate | — |
| Sprint 4 | Implementa | Review | Tokens + dark mode |
| Sprint 5 | Implementa | Review | Responsividade |
| Sprint 6 | Implementa | Gate final | DTCG sync |

---

## Critérios de Sucesso do Epic

- [ ] `npm install @stagetek/design-system` funciona (Sprint 1)
- [ ] WCAG 2.1 AA: score ≥ 8/10 (Sprint 2)
- [ ] Cobertura de testes >80% (Sprint 3)
- [ ] Storybook completo — 45+ stories (Sprints 3–6)
- [ ] CI/CD verde em cada PR (Sprint 1)
- [ ] 45+ componentes disponíveis (Sprint 5)
- [ ] Dark mode nativo funcional (Sprint 4)
- [ ] Tokens sincronizados com Figma via DTCG (Sprint 6)
- [ ] Zero débitos P0 remanescentes (Sprint 2–3)
- [ ] Bundle size < 50kb gzipped (validado por bundlesize em CI)

---

## Referências

- Assessment técnico completo: `docs/prd/technical-debt-assessment.md`
- Relatório executivo: `docs/reports/TECHNICAL-DEBT-REPORT.md`
- Histórico do Brownfield Discovery: `docs/BROWNFIELD-WORKFLOW-STATE.md`

---

*EPIC-V2.1 | @pm (Morgan) | Brownfield Discovery Fase 10 | 2026-03-06*
