# UX Specialist Review — Brownfield Discovery Fase 6
## STAGETEK Design System V2

> **Reviewer:** @ux-design-expert (Uma — Sally UX + Brad Frost Design Systems)
> **Input:** `docs/prd/technical-debt-DRAFT.md` + leitura direta de Navigation.tsx, DataTable.tsx, Header.tsx, animations.css
> **Data:** 2026-03-06
> **Veredicto:** ✅ **APPROVED** — DRAFT validado, débitos adicionais catalogados

---

## Síntese Executiva

O DRAFT reflete com precisão o estado atual do sistema. As prioridades de acessibilidade (P0) estão corretas — sem Modal acessível, sem `aria-invalid`, sem Select/Checkbox, a library é **inutilizável para qualquer produto que precise atender WCAG 2.1 AA**.

A leitura direta dos 3 componentes solicitados revelou **7 débitos adicionais** não catalogados no DRAFT, todos de severidade MÉDIO ou ALTO. Destaque para a **inacessibilidade completa por teclado no DataTable** (sort sem `tabIndex`/`onKeyDown`) e o **emoji como único conteúdo do botão de tema** no Header.

**Stack alvo proposto pelo @architect (Radix UI + CVA + OKLCH + 3-layer tokens) é aprovado pela perspectiva UX.**

---

## Questão 1: Priorização dos 13 gaps (BF-004a→m)

**Veredicto: Majoritariamente corretos. 1 ajuste recomendado.**

| ID | Componente | DRAFT | UX Review | Justificativa |
|----|-----------|-------|-----------|---------------|
| BF-004a | Select / Combobox | P0 ✅ | **P0** | Sem Select, nenhum formulário com escolhas funciona |
| BF-004b | Checkbox / Radio | P0 ✅ | **P0** | Primitivo form essencial |
| BF-004c | Textarea | P0 ✅ | **P0** | Texto longo sem alternativa |
| BF-004d | Switch / Toggle | P1 ✅ | **P1** | Confirmo — configurações, não fluxo principal |
| BF-004e | Tooltip | P1 ✅ | **P1** | Confirmo |
| BF-004f | Skeleton Loader | P1 ✅ | **P1** | Confirmo |
| BF-004g | Alert / Banner | P1 ⚠️ | **P0** | **ELEVAR:** mensagens de sistema (erro, sucesso, warning) são críticas para UX de produto — sem Alert, erros de validação ficam sem canal de comunicação global |
| BF-004h | Drawer / Sidebar | P1 ✅ | **P1** | Confirmo |
| BF-004i | Popover | P2 ✅ | **P2** | Confirmo |
| BF-004j | Avatar | P2 ✅ | **P2** | Confirmo |
| BF-004k | Tag / Chip | P2 ✅ | **P2** | Confirmo |
| BF-004l | Progress Bar | P2 ✅ | **P2** | Confirmo |
| BF-004m | Empty State | P2 ✅ | **P2** | Confirmo — mas é rápido (3h) e impacta percepção de qualidade |

**Mudança recomendada:** BF-004g Alert/Banner → **P0**.

Ordem de implementação P0 sugerida (por dependências):
1. Select/Combobox — depende de Radix UI (BF-006 deve vir antes)
2. Checkbox/Radio — depende de Radix UI
3. Alert/Banner — independente, rápido (3h), libera comunicação de erros
4. Textarea — simples, sem dependências
5. Restante com Radix UI como base

---

## Questão 2: Adoção do Radix UI

**Veredicto: ✅ APROVADO — altamente recomendado.**

### Análise de viabilidade

| Critério | Status | Detalhe |
|---------|--------|---------|
| Licença | ✅ MIT | Uso livre, sem restrições comerciais |
| Bundle size | ✅ Tree-shakeable | Cada primitivo é importado individualmente (~5-15kb por primitivo gzipped) |
| React compat | ✅ React 16.8+ | Suporta React 16, 17, 18, 19 |
| Estilização | ✅ Unstyled | Primitivos sem CSS próprio — STAGETEK mantém controle total do visual |
| Acessibilidade | ✅ WCAG 2.1 AA | Focus management, keyboard nav, ARIA roles — tudo built-in |
| Manutenção | ✅ Ativo | Desenvolvido pela WorkOS, atualizações regulares |

### Por que é a escolha certa para STAGETEK

O ponto crítico: Radix UI entrega primitivos **sem estilo mas com comportamento correto**. Isso é exatamente o que uma design system library precisa — você estiliza com tokens STAGETEK, Radix garante a acessibilidade e interação.

Para overlays especificamente (Modal, Dropdown, Tooltip, Popover):
- **Focus trap** automático em modais
- **Escape key** handling built-in
- **Portal rendering** correto
- **ARIA attributes** gerenciados automaticamente
- **Prevent body scroll** em modais

**Risco zero de conflito visual** — é apenas comportamento, não apresentação.

**Recomendação de implementação:** Radix UI Primitives (não Radix Themes). Usar apenas os primitivos, manter o sistema de design STAGETEK intacto.

```
@radix-ui/react-dialog      → Modal (substitui UX-003)
@radix-ui/react-select      → Select/Combobox (BF-004a)
@radix-ui/react-checkbox    → Checkbox (BF-004b)
@radix-ui/react-radio-group → Radio (BF-004b)
@radix-ui/react-switch      → Switch (BF-004d)
@radix-ui/react-tooltip     → Tooltip (BF-004e)
@radix-ui/react-popover     → Popover (BF-004i)
@radix-ui/react-toast       → Toast (refatorar UX-004)
@radix-ui/react-dropdown-menu → Dropdown (reclassificar BF-001d)
```

---

## Questão 3: Estratégia de Dark Mode

**Veredicto: Ambos — `prefers-color-scheme` como fallback, `[data-theme]` como override.**

### Análise das opções

**Opção A — Apenas `[data-theme="dark"]`:**
- ✅ Controle explícito do usuário
- ✅ Pode salvar preferência
- ❌ Usuário precisa clicar para ativar mesmo que o OS já esteja em dark
- ❌ Flash of incorrect theme no primeiro carregamento se não sincronizar com localStorage

**Opção B — Apenas `prefers-color-scheme`:**
- ✅ Automático, respeita OS
- ❌ Sem controle in-app
- ❌ Não pode ser sobrescrito pelo usuário da library

**Opção C — Ambos (recomendado):**
```css
/* Base: system preference */
@media (prefers-color-scheme: dark) {
  :root {
    /* dark tokens */
  }
}

/* Override: explicit attribute (wins over media query) */
[data-theme="dark"] {
  /* dark tokens */
}

[data-theme="light"] {
  /* light tokens — force light even in dark OS */
}
```

### Por que Opção C é a escolha certa para uma library

O STAGETEK Design System é uma **library consumida por outros projetos**. Cada projeto consumidor tem necessidades diferentes:
- Alguns querem automático (respeitar OS)
- Alguns querem controle explícito (toggle no header)
- Alguns precisam forçar light mode (kiosks, contextos específicos)

A Opção C suporta todos os casos. É o padrão de shadcn/ui, Radix Themes, MUI e todas as design systems maduras.

**Implementação no Header.tsx:** o `onThemeToggle` existente controla `document.documentElement.setAttribute('data-theme', ...)` no projeto consumidor — padrão correto.

**Nota sobre o Button de tema:** o emoji 🌙 precisa ser substituído por ícone SVG com `aria-label` — veja débito adicional UX-HDR-02 abaixo.

---

## Questão 4: Validação Direta — UX-NAV, UX-DT, UX-HDR

### 4.1 Navigation (UX-NAV) — Leitura direta do componente

**Confirmo severidade MÉDIO, com adições:**

Débitos confirmados pelo DRAFT:
- ✅ `key={index}` — correto identificar
- ✅ `href='#'` fallback — problemático para screen readers e causa scroll para topo
- ✅ Ausência de `aria-current="page"` — itens ativos não são anunciados

**Débitos adicionais identificados na leitura:**

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| UX-NAV-02 | Sem `aria-label` no `<nav>` — quando múltiplas `<nav>` existem na página (ex: header + footer), screen readers não distinguem | MÉDIO | 0.5h |
| UX-NAV-03 | Itens com `onClick` sem suporte teclado explícito — `<a>` com `href="#"` ativa no Enter mas rola a página antes; itens sem `href` ficam sem foco por default | MÉDIO | 2h |
| UX-NAV-04 | Sem `rel="noopener noreferrer"` para links externos — problema de segurança e SEO | BAIXO | 0.5h |

**Classificação hierárquica:** Navigation como Molecule está correta (Brad Frost). Não é Atom (tem lógica de estado `active`, iteração sobre items).

### 4.2 DataTable (UX-DT) — Leitura direta do componente

**Confirmo severidade ALTO, com adições críticas:**

Débitos confirmados pelo DRAFT:
- ✅ Sem `aria-sort` nos headers
- ✅ Sem paginação integrada
- ✅ Sem responsividade
- ✅ Tipagem `Record<string, any>` — perda de type-safety

**Débitos adicionais identificados — CRÍTICOS:**

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| UX-DT-02 | **Sort completamente inacessível por teclado** — `th` com `onClick` mas sem `tabIndex={0}` e sem `onKeyDown` handler. Usuários de teclado não conseguem ordenar. | **ALTO** | 2h |
| UX-DT-03 | `key={index}` em rows — reordenação/filtro quebra identidade de linhas, causando re-renders incorretos | MÉDIO | 1h |
| UX-DT-04 | Loading state "Loading..." sem `aria-live="polite"` — screen readers não são notificados quando tabela carrega | MÉDIO | 1h |
| UX-DT-05 | Empty state "No data available" hardcoded em inglês — não localizável | BAIXO | 0.5h |
| UX-DT-06 | Ícones de sort (▲▼↕) são caracteres Unicode sem `aria-label` ou `aria-hidden` — lidos estranhamente por AT | MÉDIO | 1h |

**Classificação hierárquica:** DataTable como Organism está correto (tem estado interno, composição complexa).

### 4.3 Header (UX-HDR) — Leitura direta do componente

**Elevar severidade de MÉDIO para ALTO:**

Débitos confirmados pelo DRAFT:
- ✅ Sem mobile menu
- ✅ Emoji como ícone de tema
- ✅ Sem skip navigation

**Análise detalhada + débitos adicionais:**

| ID | Débito | Severidade | Esforço |
|----|--------|-----------|---------|
| UX-HDR-02 | **Emoji 🌙 como conteúdo do Button de tema** — sem `aria-label`, emoji é lido como "waning crescent moon" por screen readers em vez de "Toggle dark mode". WCAG 1.1.1 falha. | **ALTO** | 0.5h |
| UX-HDR-03 | `onThemeToggle` pode ser `undefined` (prop opcional) mas o botão é sempre renderizado quando `showThemeToggle=true` — clique silencioso sem feedback | MÉDIO | 0.5h |
| UX-HDR-04 | Sem `aria-expanded` no toggle de tema — estado on/off não comunicado | MÉDIO | 0.5h |
| UX-HDR-05 | Logo sem texto alternativo ao lado — se imagem falha, nenhuma identidade de marca visível; `logoAlt` default "Logo" é genérico | BAIXO | 1h |

**Sobre skip navigation:** É bloqueador para usuários de teclado — navegar com Tab por um header completo antes de chegar ao conteúdo é inaceitável (WCAG 2.4.1). Deve ser P0 quando o Header for refatorado.

---

## Questão 5: animations.css — Remover ou Refatorar?

**Veredicto: ✅ REFATORAR — mas refatoração profunda, quase uma reescrita.**

### O que funciona bem (manter)

| Elemento | Valor | Ação |
|---------|-------|------|
| `prefers-reduced-motion` (linha 387-395) | ✅ Correto e completo | Manter exatamente como está |
| Responsive breakpoints para animations | ✅ Boa prática | Manter |
| Micro-interactions (`.micro-hover-lift`, `.micro-hover-scale`, `.micro-click-bounce`) | ✅ Valor UX real | Manter com tokens corretos |
| Loading states (`.loading-quantum`) | ✅ Útil | Manter — integrar com Skeleton Loader (BF-004f) |
| Namespace `stagetek-` nos keyframes | ✅ Correto | Manter padrão |
| `stagetek-cyber-pulse` usa `--stagetek-red-primary` | ✅ Token correto | Manter referência |

### O que deve ser refatorado (remover tokens errados)

| Elemento | Problema | Ação |
|---------|---------|------|
| `--neon-red`, `--neon-blue`, `--neon-purple`, `--neon-green`, `--neon-pink` | Fora do sistema STAGETEK | **Remover** — nenhum desses existe em tokens.css |
| `--cyber-black`, `--cyber-dark`, `--cyber-grid` | Sem rastreamento no design system | **Mapear** para tokens dark mode quando implementado |
| `.text-holographic`, `.text-glitch`, `.bg-cyber-grid` | Usam tokens neon inexistentes | **Refatorar** com tokens STAGETEK ou remover se não usados |
| `.glass-cyber`, `.glass-neon` | Cores hardcoded `rgba(26, 26, 46, 0.7)` | **Tokenizar** com variáveis dark mode |
| `--ease-quantum`, `--ease-cyber` | Nomes temáticos sem padrão | **Renomear** para `--ease-smooth`, `--ease-spring` |

### Plano de refatoração

**Fase 1 (junto com BF-005 — token architecture):**
Criar motion tokens no sistema de 3 camadas:
```css
/* Primitivos */
--duration-25: 0.25s;
--duration-50: 0.5s;
--ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--ease-spring: cubic-bezier(0.68, -0.55, 0.265, 1.55);

/* Semânticos */
--motion-duration-interaction: var(--duration-25);
--motion-duration-transition: var(--duration-50);
--motion-ease-default: var(--ease-out);
```

**Fase 2:** Remover todas as variáveis `--neon-*` e `--cyber-*`, substituir por tokens semânticos.

**Fase 3:** Avaliar quais utilitários (`.animate-float`, `.animate-glow`, etc.) têm uso real no projeto antes de manter ou remover.

**Contexto STAGETEK:** A marca é de entretenimento/rigging — um toque "futurista" pode ser on-brand. Mas as cores neon atualmente usadas (azul, roxo, verde) não fazem parte da identidade STAGETEK (vermelho + preto + branco). Refatorar mantendo o espírito, não o vocabulário de cor errado.

---

## Débitos Adicionais Identificados

*Não presentes no DRAFT — encontrados na leitura direta dos componentes*

| ID | Débito | Componente | Severidade | Esforço | Prioridade |
|----|--------|-----------|-----------|---------|-----------|
| UX-NAV-02 | `<nav>` sem `aria-label` | Navigation | MÉDIO | 0.5h | P2 |
| UX-NAV-03 | Suporte teclado incompleto em itens com onClick | Navigation | MÉDIO | 2h | P2 |
| UX-NAV-04 | Sem `rel` em links externos | Navigation | BAIXO | 0.5h | P3 |
| UX-DT-02 | Sort inacessível por teclado (sem tabIndex/onKeyDown) | DataTable | ALTO | 2h | P1 |
| UX-DT-03 | `key={index}` em rows | DataTable | MÉDIO | 1h | P2 |
| UX-DT-04 | Loading sem `aria-live` | DataTable | MÉDIO | 1h | P2 |
| UX-DT-05 | Strings hardcoded em inglês | DataTable | BAIXO | 0.5h | P3 |
| UX-DT-06 | Sort icons sem aria-label | DataTable | MÉDIO | 1h | P2 |
| UX-HDR-02 | Emoji 🌙 sem `aria-label` (WCAG 1.1.1) | Header | ALTO | 0.5h | P1 |
| UX-HDR-03 | Button tema renderiza com handler undefined | Header | MÉDIO | 0.5h | P2 |
| UX-HDR-04 | Sem `aria-expanded` no tema toggle | Header | MÉDIO | 0.5h | P2 |
| UX-HDR-05 | logoAlt default "Logo" genérico | Header | BAIXO | 1h | P3 |

**Impacto no esforço total:** +~10.5h adicionais. Total revisado: ~314.5h

---

## Validação das Prioridades P0 do DRAFT

Confirmo todos os 8 débitos P0:

| ID | Validação |
|----|----------|
| TD-001 Zero testes | ✅ P0 correto |
| TD-002 Storybook sem stories | ✅ P0 correto |
| TD-003 dist/ não gerada | ✅ P0 correto |
| UX-003 Modal inacessível | ✅ P0 correto — bloqueador WCAG |
| UX-002 Input sem aria-invalid | ✅ P0 correto |
| UX-005 FormField id='' bug | ✅ P0 correto |
| UX-007 WCAG 2.1 AA | ✅ P0 correto |
| BF-006 Sem Radix UI | ✅ P0 correto |
| BF-004a Select/Combobox | ✅ P0 correto |
| BF-004b Checkbox/Radio | ✅ P0 correto |
| BF-004c Textarea | ✅ P0 correto |
| **BF-004g Alert/Banner** | **⬆️ Elevado para P0** |

---

## Recomendações para @qa (Fase 7)

1. **Validar UX-DT-02** (sort inacessível por teclado) — é o débito mais crítico não presente no DRAFT original. Teste: Tab até o header, pressionar Enter/Space, verificar se ordenação ocorre.

2. **Validar se reclassificação hierárquica (BF-001a→d)** gera imports circulares — Modal e Card são referenciados em múltiplos lugares; mover de atoms/ pode quebrar imports existentes antes da refatoração.

3. **Confirmar escopo CI/CD mínimo** — com dist/ não gerada (TD-003), o pipeline mínimo precisa: lint → typecheck → build → publicar. Storybook deploy é separado.

4. **Testar `animations.css`** — verificar se algum componente importa este arquivo. Se nenhum importar, pode ser que seja dead code hoje.

5. **Validar UX-HDR-02** (emoji sem aria-label) com screen reader real — VoiceOver (Mac) ou NVDA (Windows) para confirmar comportamento atual.

---

## Conclusão

O DRAFT está **aprovado para avançar para a Fase 7 (QA Gate)**. As validações UX confirmam a direção arquitetural (Radix UI + CVA + OKLCH + 3-layer tokens + dark mode dual strategy).

**Ajustes ao DRAFT antes da Fase 8:**
1. Elevar BF-004g (Alert/Banner) de P1 → P0
2. Adicionar os 12 débitos adicionais identificados na leitura direta
3. Atualizar esforço total: 304h → 314.5h

**Veredicto UX:** ✅ APPROVED — prosseguir para Fase 7 (@qa)

---

*Brownfield Discovery Fase 6 | @ux-design-expert (Uma) | 2026-03-06*
