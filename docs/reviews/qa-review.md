# QA Gate Review — Brownfield Discovery Fase 7
## STAGETEK Design System V2

> **Reviewer:** @qa (Quinn — Guardian)
> **Inputs:** `docs/prd/technical-debt-DRAFT.md` + `docs/reviews/ux-specialist-review.md` + análise direta de código
> **Data:** 2026-03-06
> **Veredicto:** ✅ **APPROVED** — Assessment completo e acionável. Débitos adicionais catalogados.

---

## QA Gate — 7 Critérios de Validação

| # | Critério | Status | Nota |
|---|---------|--------|------|
| 1 | Todos os débitos validados com severidade e esforço | ✅ PASS | 47 débitos (35 DRAFT + 12 UX + 4 QA novos) |
| 2 | Nenhum gap crítico descoberto sem cobertura | ⚠️ PASS c/ ressalvas | 4 gaps críticos adicionais catalogados abaixo |
| 3 | Dependências mapeadas entre débitos | ✅ PASS | Radix UI como pré-requisito explícito para overlays |
| 4 | Reviews dos especialistas completas | ✅ PASS | Fases 1, 3, 4, 6 concluídas; 2 e 5 corretamente puladas |
| 5 | Estimativas de esforço razoáveis | ✅ PASS | ~320h total — credível para escopo identificado |
| 6 | Matriz de prioridades internamente consistente | ✅ PASS | P0/P1/P2/P3 coerentes entre seções |
| 7 | Acionabilidade para criação de épicos e stories | ✅ PASS | Granularidade suficiente para story mapping |

**RESULTADO: 7/7 critérios validados. APPROVED.**

---

## Questão 1: Ordem de criação de testes (0/22, WCAG 3/10)

**Resposta: Estratégia em 4 ondas — fundação → acessibilidade → comportamento → integração.**

A ordem correta prioriza: (a) velocidade de CI, (b) cobertura de riscos P0, (c) fundação para testes subsequentes.

### Onda 1 — Atoms sem dependências (dias 1-2, ~16h)
Maior ROI: simples de testar, bloqueiam menos outros testes, executam em <1s.

| Componente | Foco principal | Esforço |
|-----------|---------------|---------|
| Button | type="button", variantes, click handler, disabled | 2h |
| Input | value/onChange, aria-invalid, estados de erro | 2h |
| Label | htmlFor, associação com Input | 1h |
| Badge | variantes de cor, conteúdo | 1h |
| LoadingSpinner | aria-label, visibilidade | 1h |

### Onda 2 — Acessibilidade crítica P0 (dias 3-4, ~12h)
Resolve os bloqueadores WCAG antes de construir mais componentes.

| Componente | Foco principal | Esforço |
|-----------|---------------|---------|
| FormField | id gerado automaticamente, aria-labelledby, erro prop | 3h |
| Modal (após Radix) | focus trap, Escape, aria-dialog, aria-labelledby | 4h |
| Toast (após Radix) | aria-live, auto-dismiss, posicionamento | 3h |

### Onda 3 — Comportamento stateful (dias 5-6, ~10h)

| Componente | Foco principal | Esforço |
|-----------|---------------|---------|
| DataTable | sort (incluindo teclado), empty state, loading state | 4h |
| Navigation | aria-current, key estável, mobile | 3h |
| Dropdown (após Radix) | keyboard nav, close on Escape | 3h |

### Onda 4 — Integração (dia 7, ~6h)
Testa composições e fluxos cruzados.

| Teste | Foco |
|-------|------|
| Header + Navigation | Skip link, tema toggle, responsive |
| FormField + Input + Button | Submit form completo |
| Accessibility audit global | jest-axe em todos os 22 componentes de uma vez |

**Total estimado:** ~44h de criação de testes. Cobertura projetada: >80%.

---

## Questão 2: Playwright + @axe-core vs. Testing Library manual ARIA?

**Resposta: AMBOS — papéis complementares, não alternativos.**

### Estratégia recomendada (2 camadas)

**Camada 1 — Testes unitários de acessibilidade (jest-axe):**
```bash
npm install --save-dev jest-axe @types/jest-axe
```
- Roda em cada `npm test` (CI sempre)
- Detecta: ARIA incorreto, labels ausentes, contraste
- Exemplo:
  ```tsx
  import { axe } from 'jest-axe';
  it('Button is accessible', async () => {
    const { container } = render(<Button>Click me</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });
  ```

**Camada 2 — Testes de acessibilidade integrados (Playwright + @axe-core):**
```bash
npm install --save-dev @axe-core/playwright
```
- Roda em CI nightly ou pre-release
- Detecta: problemas que dependem de DOM renderizado real (color contrast, focus flow, scroll)
- Testa o Storybook publicado — valida documentação E produto

**Timing recomendado:**
- jest-axe: toda CI run (< 30s overhead)
- Playwright axe: nightly build ou tag de release

**Vantagem específica para design systems:** Playwright permite testar stories do Storybook como páginas reais — um único script valida TODOS os componentes documentados automaticamente.

---

## Questão 3: Escopo mínimo de CI/CD

**Resposta: 6 steps para CI, 3 steps adicionais para CD.**

### CI mínimo (GitHub Actions — `.github/workflows/ci.yml`)

```yaml
name: CI
on: [push, pull_request]
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci

      # Step 1: Lint
      - run: npm run lint

      # Step 2: Type check
      - run: npm run type-check

      # Step 3: Tests (quando existirem)
      - run: npm test -- --coverage

      # Step 4: Build (gera dist/)
      - run: npm run build

      # Step 5: Bundle size (valida < 50kb)
      - run: npm run analyze

      # Step 6: Build Storybook (valida docs)
      - run: npm run build-storybook
```

### CD (publish — `.github/workflows/release.yml`)
```yaml
on:
  push:
    tags: ['v*']
steps:
  # [todos os steps CI acima]
  - run: npm publish --access public
    env:
      NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

**Observações importantes:**
- `semantic-release` está em devDependencies — pode substituir o publish manual
- Playwright não deve rodar no CI mínimo (slow, falha em ambientes sem browser por padrão)
- O `bundlesize` só funciona após `npm run build` — ordenação correta já prevista acima

---

## Questão 4: Reclassificação hierárquica gera imports circulares?

**Resposta: NÃO. Reclassificação é completamente segura.**

### Análise de imports verificada no código

Padrão atual de inter-layer imports:
```
Header.tsx      → import { Button } from '../../atoms/Button'     ✓ relativo
FormField.tsx   → import { Input }  from '../../atoms/Input'      ✓ relativo
FormField.tsx   → import { Label }  from '../../atoms/Label'      ✓ relativo
SearchBar.tsx   → import { Input }  from '../../atoms/Input'      ✓ relativo
SearchBar.tsx   → import { Button } from '../../atoms/Button'     ✓ relativo
```

**Conclusão:** Todos os imports inter-layer usam **caminhos relativos diretos**, não os barrels. Isso significa que mover Modal, Card, Toast, Dropdown entre camadas requer apenas atualizar os barrels (`atoms/index.ts`, `molecules/index.ts`, `organisms/index.ts`) — sem tocar nos componentes consumidores.

**Plano de reclassificação segura:**
1. Mover arquivos `src/components/atoms/{Modal,Card,Toast,Dropdown}/` para destinos corretos
2. Remover exports dos barrels de origem
3. Adicionar exports nos barrels de destino
4. `npm run type-check` valida que nada quebrou

**Tempo estimado:** 2h para os 4 componentes.

---

## Questão 5: Gaps não cobertos pelos especialistas de sistema e UX

**4 gaps críticos identificados via análise direta de código:**

### GAP-QA-001: `vite.config.ts` AUSENTE — CRÍTICO P0

**Severidade: CRÍTICO | Esforço: 3h | Prioridade: P0**

Não existe `vite.config.ts` na raiz do projeto. O script `npm run build = tsc && vite build` executará Vite em **modo padrão de aplicação** (espera `index.html`, produz bundle de app), não em **modo library**.

Sem `vite.config.ts` com `lib.entry`, o output em `dist/` será incompatível com o declarado em `package.json`:
- `"main": "dist/index.js"` → arquivo NÃO gerado
- `"module": "dist/index.esm.js"` → arquivo NÃO gerado
- `"types": "dist/index.d.ts"` → gerado pelo `tsc`, correto

O débito TD-003 ("dist/ não gerada") é mais grave que documentado: **não é apenas que o build não foi executado, é que o build falharia ou geraria output errado mesmo se executado**.

### GAP-QA-002: `jest.config.ts` AUSENTE — ALTO P0

**Severidade: ALTO | Esforço: 1h | Prioridade: P0**

Não existe `jest.config.ts` ou `jest.config.js` na raiz. Jest está em devDependencies com configuração de scripts (`test`, `test:watch`, `test:coverage`), mas sem config file:
- Jest não saberá como transformar arquivos `.tsx` com TypeScript
- `@testing-library/react` requer jsdom environment
- `npm test` falharia imediatamente com "Transform not configured" ou similar

Configuração mínima necessária:
```ts
// jest.config.ts
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['@testing-library/jest-dom'],
};
```
*(Requer instalar `ts-jest` — não está em devDependencies)*

### GAP-QA-003: React em `dependencies` E `peerDependencies` — ALTO P1

**Severidade: ALTO | Esforço: 0.5h | Prioridade: P1**

`package.json` declara React em ambos `dependencies` e `peerDependencies`:
```json
"dependencies": { "react": ">=16.8.0", "react-dom": ">=16.8.0" },
"peerDependencies": { "react": ">=16.8.0", "react-dom": ">=16.8.0" }
```

Resultado: consumidores do `@stagetek/design-system` recebem React como `dependency` direta, podendo instalar **duas instâncias de React** no mesmo projeto. Isso causa erro fatal em React Hooks: *"Invalid hook call. Hooks can only be called inside a function component."*

Correção: remover `react` e `react-dom` de `dependencies` (manter apenas em `peerDependencies`).

### GAP-QA-004: `animations.css` é dead code — BAIXO P3

**Severidade: BAIXO | Esforço: 0.5h | Prioridade: P3**

Análise de imports confirma: `animations.css` **não é importado por nenhum componente**. O arquivo existe em `src/styles/animations.css` mas nenhum arquivo `.tsx`, `.ts` ou `.css` na pasta `src/` o referencia.

Não está no output de build, não afeta bundle size. Mas gera confusão (está documentado no CLAUDE.md como "sistemas de tokens conflitantes" UX-008, quando na verdade não está nem em uso).

Impacto no DRAFT: UX-008 ("2 sistemas de tokens conflitantes") é **severidade incorreta** — como animations.css não é importado, o conflito é potencial, não real. Recomendo reclassificar de ALTO P1 para MÉDIO P2.

---

## Débitos Adicionais — Resumo QA

| ID | Débito | Severidade | Esforço | Prioridade |
|----|--------|-----------|---------|-----------|
| QA-001 | `vite.config.ts` ausente — build library mode não configurado | CRÍTICO | 3h | P0 |
| QA-002 | `jest.config.ts` ausente + `ts-jest` ausente — testes não executam | ALTO | 1h | P0 |
| QA-003 | React em `dependencies` duplicando peerDependencies | ALTO | 0.5h | P1 |
| QA-004 | `animations.css` dead code | BAIXO | 0.5h | P3 |

**Impacto total:** +5h adicionais. Esforço total revisado: **314.5h → 319.5h**

**Reclassificação recomendada:** UX-008 (sistemas tokens conflitantes) → MÉDIO P2 (de ALTO P1), pois o conflito é potencial, não real (animations.css não está em uso).

---

## Validação de Consistência do DRAFT

### Débitos P0 — Todos confirmados

| ID | Validação QA |
|----|-------------|
| TD-001 Zero testes | ✅ Confirmado + GAP-QA-002 agrava (jest config ausente) |
| TD-002 Storybook 1/22 | ✅ Confirmado — 1 story para Icon, zero para os demais |
| TD-003 dist/ não gerada | ✅ **Agravado** → GAP-QA-001: build incorretamente configurado |
| UX-003 Modal inacessível | ✅ Confirmado |
| UX-002 Input sem aria-invalid | ✅ Confirmado |
| UX-005 FormField id='' bug | ✅ Confirmado |
| UX-007 WCAG 3/10 | ✅ Confirmado |
| BF-006 Sem Radix UI | ✅ Confirmado — pré-requisito para 9 componentes |
| BF-004a Select/Combobox | ✅ Confirmado P0 |
| BF-004b Checkbox/Radio | ✅ Confirmado P0 |
| BF-004c Textarea | ✅ Confirmado P0 |
| BF-004g Alert/Banner | ✅ Elevação para P0 pelo @ux aprovada |

### Prioridades inconsistentes — 1 ajuste recomendado

| ID | DRAFT | Revisão QA | Justificativa |
|----|-------|-----------|---------------|
| UX-008 tokens conflitantes | ALTO P1 | **MÉDIO P2** | animations.css não está importado — conflito potencial, não real |

---

## Riscos para as Fases Seguintes

### Risco 1 — Dependências entre P0 (sequenciamento crítico)

A execução dos P0 tem dependências que impactam o sequenciamento:

```
GAP-QA-001 (vite.config) → TD-003 (dist)
GAP-QA-002 (jest.config) → TD-001 (0 testes)
BF-006 (Radix UI)        → UX-003 (Modal) + BF-004a/b/d/e (novos componentes)
```

Sugestão para Epic de P0 (@pm):
- **Sprint 1:** GAP-QA-001 + GAP-QA-002 (infrastructure) — 4h
- **Sprint 2:** BF-006 (Radix) + UX-003/002/005 (acessibilidade base) — 33h
- **Sprint 3:** TD-001 + TD-002 (testes + Storybook) — 60h

### Risco 2 — Vite 4 (TD-010) pode bloquear library mode

Vite 4 suporta library mode mas tem limitações com CSS Modules (relevante para TD-004 — CSS inconsistente). Recomendo mover para Vite 6 (ou mínimo Vite 5) como parte da configuração do GAP-QA-001, evitando retrabalho.

### Risco 3 — `ts-jest` não está em devDependencies

`jest.config.ts` precisará de `ts-jest` para transformar TypeScript. Esta dependência está **faltando** e deve ser instalada junto com GAP-QA-002:
```bash
npm install --save-dev ts-jest babel-jest @babel/preset-typescript
```
Alternativa mais moderna: `vitest` (integra nativamente com Vite, sem config extra). Vale avaliar com @architect.

---

## Conclusão e Veredicto Final

### Contagem final de débitos

| Origem | Quantidade | Esforço |
|--------|-----------|---------|
| DRAFT (@architect) | 35 | 304h |
| UX Review (@ux-design-expert) | 12 | +10.5h |
| QA Review (@qa) | 4 | +5h |
| **TOTAL** | **51** | **~319.5h** |

### Distribuição por prioridade revisada

| Prioridade | Quantidade | Esforço |
|-----------|-----------|---------|
| P0 — Bloqueadores | 13 | ~99h |
| P1 — Alta | 20 | ~155h |
| P2 — Média | 14 | ~61h |
| P3 — Baixa | 4 | ~4.5h |

### Veredicto

**✅ APPROVED — Avançar para Fase 8 (Assessment Final, @architect)**

O DRAFT é abrangente, as especialistas de UX e QA adicionaram profundidade significativa, e todos os gaps críticos foram catalogados. O assessment é acionável e suficientemente granular para criação de épico + stories na Fase 10.

**Condições para o Assessment Final (Fase 8):**
1. Incorporar os 4 débitos QA ao documento final
2. Reclassificar UX-008 de ALTO P1 → MÉDIO P2
3. Atualizar esforço total: 304h → 319.5h
4. Atualizar contagem: 35 → 51 débitos
5. Documentar a dependência: `vite.config` deve ser P0 na Sprint 1, não na mesma sprint que os testes

**Não há itens que requeiram retorno à Fase 4 (DRAFT).**

---

*Brownfield Discovery Fase 7 | @qa (Quinn) | 2026-03-06*
