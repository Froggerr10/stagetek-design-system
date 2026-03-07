# STAGETEK Design System V2
# Relatório Executivo — Diagnóstico de Débito Técnico

> **Para:** David De Cunto (Owner / Decisor)
> **De:** Time AIOX — @architect · @ux-design-expert · @qa · @analyst
> **Data:** 2026-03-06
> **Documento base:** `docs/prd/technical-debt-assessment.md`

---

## TL;DR — O que você precisa saber agora

A library `@stagetek/design-system` v2.0.0 **não pode ser publicada nem adotada** em seu estado atual. O processo de Brownfield Discovery identificou **51 problemas** distribuídos em 4 camadas críticas. A boa notícia: a fundação arquitetural é sólida — o problema é de execução, não de conceito. A refoundation progressiva em **6 sprints (~320h)** transforma a library em um produto de nível premium, competitivo com MUI e shadcn/ui.

**Sprint 1 custa ~15h e já desbloqueia o desenvolvimento seguro.**

---

## 1. Situação Atual

### O que está publicado hoje

```
@stagetek/design-system v2.0.0
├── 22 componentes React/TypeScript
├── Atomic Design como intenção arquitetural
├── Tokens de cores e tipografia bem estruturados
└── ❌ Sem dist/ gerada — package não instalável
```

### O que a auditoria encontrou

| Camada | Status | Detalhe crítico |
|--------|--------|----------------|
| **Build** | ❌ Quebrado | `vite.config.ts` ausente — library mode nunca configurado |
| **Acessibilidade** | ❌ Crítico | WCAG 2.1 AA: 3/10 — 7 critérios falhando |
| **Testes** | ❌ Zero | 0/22 componentes testados |
| **Documentação** | ❌ Mínima | 1/22 stories no Storybook |
| **Componentes** | ⚠️ Incompleto | 22/45 mínimo viável (49%) |

### Diagnóstico em uma linha

> A library tem DNA correto mas corpo não construído. Tokens bons, TypeScript strict, arquitetura Atomic Design declarada — porém overlays inacessíveis, build quebrada, zero testes e 23 componentes essenciais faltando.

---

## 2. Impacto de Negócio

### Se nada for feito

| Risco | Consequência |
|-------|-------------|
| WCAG 3/10 | Clientes enterprise/governo não podem adotar — **bloqueador de contrato** |
| Zero testes | Qualquer alteração pode quebrar componentes sem detecção imediata |
| Library não publicável | Não pode ser instalada via npm — dependência interna inviável |
| 23 componentes faltando | Times externos terão que construir por conta própria, anulando o valor da library |
| Overlays inacessíveis | Modal, Dropdown, Toast — os componentes mais usados em qualquer produto |

### Se a refoundation for executada

| Resultado | Valor |
|-----------|-------|
| Library publicável no npm | Adoção imediata por todos os projetos Stagetek |
| WCAG 2.1 AA | Elegibilidade para contratos enterprise e governo |
| 45+ componentes | Cobertura de 100% dos casos de uso comuns |
| Design tokens W3C DTCG | Sincronização automática Figma ↔ código |
| Dark mode nativo | Atende 82% dos usuários que preferem tema escuro |
| CI/CD automatizado | Releases sem risco — builds validadas automaticamente |

---

## 3. Mapa de Débitos — Visão Executiva

### 51 problemas identificados — distribuição por impacto

```
██████████████████████████████ P0 — Bloqueadores (15)
              ████████████████ P1 — Alta prioridade (25)
                    ████████   P2 — Média prioridade (8)
                          ██   P3 — Housekeeping (3)
```

### Os 5 débitos de maior impacto (ação imediata)

| # | Débito | Por que é urgente |
|---|--------|------------------|
| 1 | **Build não funciona** (`vite.config.ts` ausente) | Nenhum release é possível |
| 2 | **WCAG 2.1 AA não atendido** (3/10) | Risco legal + exclusão de mercado enterprise |
| 3 | **Modal completamente inacessível** | O componente mais crítico sem foco, Escape, ARIA |
| 4 | **Select/Checkbox ausentes** | Nenhum formulário é construível com a library |
| 5 | **Zero testes** | Qualquer desenvolvimento futuro é desenvolvimento no escuro |

### Descobertas críticas exclusivas desta auditoria

Dois problemas **não documentados anteriormente** foram descobertos na análise profunda:

- **`vite.config.ts` ausente:** O script `npm run build` executaria Vite em modo app (não library), gerando output incorreto mesmo que rodado. A library nunca poderia ter sido construída corretamente.
- **`React` em `dependencies` e `peerDependencies`:** Consumidores da library correm risco de instalar duas instâncias de React, causando erro fatal em Hooks — o tipo de bug que custa dias para diagnosticar.

---

## 4. Análise de Risco

### Matriz de probabilidade × impacto

| Cenário | Probabilidade | Impacto | Ação |
|---------|--------------|---------|------|
| Adotar library atual em produto real | Alta | **Crítico** — falha em produção | ❌ Não fazer |
| Publicar no npm hoje | Alta | **Crítico** — quebra em consumidores | ❌ Não fazer |
| Executar Sprint 1 (~15h) e não mais | Baixa | Médio — library instalável mas insegura | ⚠️ Mínimo |
| Executar Sprints 1–3 (~138h) | Baixa | **Baixo** — library utilizável e testada | ✅ Recomendado imediato |
| Executar todos os 6 Sprints (~320h) | Baixa | **Zero** — library premium, market-ready | ✅ Objetivo final |

### O que os especialistas validaram

- ✅ **@ux-design-expert:** Adoção de Radix UI aprovada (MIT, unstyled, tree-shakeable). Dark mode via `[data-theme]` + `prefers-color-scheme`.
- ✅ **@qa:** Sem risco de import circular na reorganização dos componentes. Estratégia de testes em 4 ondas aprovada.
- ✅ **@architect:** Refoundation progressiva (não reescrita). Stack alvo Radix UI + CVA + OKLCH + Vite 6.

---

## 5. Investimento vs. Custo de Não-Fazer

### Custo da inação (estimativa)

Cada time que usa a library e encontra os problemas atuais gasta tempo resolvendo workarounds:
- Modal inacessível: cada time recria a solução isoladamente (~8–16h por time)
- Select ausente: cada time usa uma biblioteca diferente (fragmentação de design)
- Zero testes: bugs em produção sem cobertura de regressão

**Uma única equipe gastando 3 semanas contornando problemas da library = custo equivalente ao Sprint 1+2 completos.**

### Custo da solução

| Sprint | Foco | Esforço | Resultado |
|--------|------|---------|----------|
| **Sprint 1** | Infrastructure | ~15h | Library instalável, CI/CD funcional |
| **Sprint 2** | Accessibility Foundation | ~58h | WCAG base, Radix UI, 4 componentes novos |
| **Sprint 3** | Testing & Docs | ~65h | Confiabilidade, Storybook completo |
| Sprint 4 | Token Architecture | ~55h | Dark mode, 3-layer tokens, OKLCH |
| Sprint 5 | Component Completion | ~65h | 45+ componentes, responsividade |
| Sprint 6 | Polish & DTCG | ~43h | Figma sync, motion tokens |
| **TOTAL** | | **~301h** | **Library premium** |

### Ponto de retorno

Após **Sprint 3 (~138h)** a library está:
- Instalável via npm
- Testada (cobertura >80%)
- WCAG AA em todos os componentes existentes
- Com CI/CD automatizado
- Documentada com Storybook

**Esse é o MVP da library como produto.**

---

## 6. Roadmap — 6 Sprints

```
SPRINT 1 (~15h)     SPRINT 2 (~58h)     SPRINT 3 (~65h)
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│ vite.config │     │ Radix UI    │     │ 22 testes   │
│ jest.config │────►│ Modal a11y  │────►│ 22 stories  │
│ CI/CD       │     │ Select/Check│     │ jest-axe    │
│ npm fix     │     │ Alert/Banner│     │ Playwright  │
└─────────────┘     └─────────────┘     └─────────────┘
    Semana 1–2          Semana 3–5          Semana 6–8

SPRINT 4 (~55h)     SPRINT 5 (~65h)     SPRINT 6 (~43h)
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│ 3-layer     │     │ Switch      │     │ Popover     │
│ tokens      │────►│ Tooltip     │────►│ Avatar      │
│ Dark mode   │     │ Skeleton    │     │ DTCG/Figma  │
│ OKLCH       │     │ Responsive  │     │ Motion      │
└─────────────┘     └─────────────┘     └─────────────┘
    Semana 9–11         Semana 12–14        Semana 15–16
```

**Milestone crítico:** Após Sprint 3 (semana 8) → library utilizável em produção.

---

## 7. Stack Tecnológica Final

A equipe de especialistas convergiu na seguinte stack para V2.1:

| Componente | Tecnologia | Razão |
|-----------|-----------|-------|
| Overlays | **Radix UI** (MIT) | Acessibilidade garantida, unstyled |
| Variantes | **CVA + clsx** | Type-safe, elimina string concatenation |
| Cores | **OKLCH** (3 camadas) | Uniformidade perceptual, dark mode |
| Build | **Vite 6** library mode | Corrige QA-001, tree-shaking nativo |
| Testes unit | **jest-axe** | A11y em cada CI run |
| Testes e2e | **@axe-core/playwright** | A11y no DOM renderizado, nightly |
| Tokens sync | **W3C DTCG** → Figma | Figma ↔ código automatizados |
| Dark mode | `[data-theme]` + `prefers-color-scheme` | Controle e automação simultâneos |

---

## 8. Recomendação

### Decisão recomendada: ✅ Executar refoundation progressiva

**Por quê agora:**
1. O custo de Sprint 1 (~15h) é trivial — desbloqueia todo o restante
2. Cada projeto Stagetek que tenta usar a library sem esses fixes paga o custo de workarounds
3. A fundação (tokens, TypeScript, arquitetura Atomic Design) é boa — seria desperdício abandonar
4. WCAG 2.1 AA é crescentemente obrigatório em contratos — o mercado está exigindo

**Por quê não reescrever do zero:**
- Os tokens, TypeScript config e estrutura de pastas estão corretos
- Os 22 componentes existentes têm valor — precisam ser corrigidos, não recriados
- Reescrita total custaria 2x mais e não garantiria resultado melhor

**O que NÃO fazer:**
- ❌ Usar a library atual em qualquer produto sem executar Sprint 1+2 primeiro
- ❌ Publicar no npm antes do Sprint 1 completo
- ❌ Construir novos componentes antes de resolver os overlays (Radix UI primeiro)

---

## 9. Próximos Passos Imediatos

| Ação | Responsável | Esforço | Resultado |
|------|-----------|---------|----------|
| **1. Criar `vite.config.ts`** em library mode | @dev | 3h | Build funcional |
| **2. Criar `jest.config.ts`** + instalar ts-jest | @dev | 1h | Testes executam |
| **3. Corrigir `package.json`** — remover React de dependencies | @dev | 0.5h | npm publish seguro |
| **4. Executar `npm run build`** — validar dist/ | @dev | 0.5h | Package instalável |
| **5. Criar CI pipeline** no GitHub Actions | @devops | 2h | Qualidade automatizada |
| **6. Briefing @pm** para criação do Épico V2.1 | @pm | 2h | Stories prontas para @dev |

**Tempo total para library instalável: ~9h de trabalho focado.**

---

## 10. Rastreabilidade

Este relatório é baseado em análise direta do código-fonte realizada em múltiplas fases:

| Fase | Artefato | Contribuição |
|------|---------|-------------|
| F1 — Sistema | `docs/architecture/system-architecture.md` | Build, TypeScript, estrutura de pastas |
| F3 — Frontend/UX | `docs/frontend/frontend-spec.md` | Componentes, WCAG, UX flows |
| F4 — DRAFT | `docs/prd/technical-debt-DRAFT.md` | 35 débitos iniciais + Brad Frost Review |
| F6 — UX Review | `docs/reviews/ux-specialist-review.md` | 12 débitos adicionais, 5 decisões UX |
| F7 — QA Gate | `docs/reviews/qa-review.md` | 4 débitos críticos (vite.config, jest), APPROVED |
| F8 — Assessment | `docs/prd/technical-debt-assessment.md` | 51 débitos consolidados, 6 sprints |

**Todos os débitos são rastreáveis ao código-fonte real — nenhuma inferência sem evidência.**

---

*STAGETEK Design System V2 — Relatório Executivo de Débito Técnico*
*Brownfield Discovery Fase 9 | @analyst (Atlas) | 2026-03-06*
*Próxima fase: Fase 10 — @pm → Epic + Stories para desenvolvimento*
