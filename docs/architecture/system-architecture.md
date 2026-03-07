# STAGETEK Design System V2 — Brownfield Architecture Document

> **Estado:** ATUAL (não aspiracional) — documenta o que EXISTE, incluindo débitos técnicos e inconsistências reais.
> **Gerado por:** @architect via Brownfield Discovery Fase 1
> **Data:** 2026-03-06

---

## Change Log

| Data | Versão | Descrição | Autor |
|------|--------|-----------|-------|
| 2026-03-06 | 1.0 | Análise brownfield inicial | @architect / Orion |

---

## Quick Reference — Arquivos Críticos

| Papel | Arquivo |
|-------|---------|
| Entry point | `src/index.ts` |
| Exports de componentes | `src/components/index.ts` |
| Design tokens (CSS vars) | `src/styles/tokens.css` |
| Estilos globais + imports | `src/styles/index.css` |
| Animações | `src/styles/animations.css` |
| PRD do produto | `docs/PRD-STAGETEK-DESIGN-SYSTEM.md` |
| Configuração build | `vite.config.ts` (implícito — não lido) |
| Configuração TS | `tsconfig.json` (implícito) |
| ESLint | `.eslintrc.js` |
| Storybook config | `.storybook/main.ts` |

---

## High Level Architecture

### Resumo Técnico

Biblioteca de componentes React publicável como pacote NPM (`@stagetek/design-system`). Não é uma aplicação — é uma **library** consumida por outras aplicações STAGETEK. Sem backend, sem banco de dados.

### Stack Real (de package.json)

| Categoria | Tecnologia | Versão | Notas |
|-----------|------------|--------|-------|
| Linguagem | TypeScript | ^5.9.2 | strict mode configurado |
| UI | React | >=16.8.0 | peer dependency |
| Build | Vite | ^4.4.5 | ⚠️ versão 4, não 5 — desatualizada |
| CSS | CSS Modules + CSS plain | misto | ⚠️ INCONSISTÊNCIA — ver débitos |
| Linting | ESLint + TypeScript ESLint | ^6.0.0 | configurado |
| Storybook | v8.6.14 | ^8.6.14 | instalado, pouco usado |
| Testes | Jest + Testing Library | ^29.5.0 | instalado, ZERO testes criados |
| E2E | Playwright | ^1.36.0 | instalado, sem uso |
| Releases | semantic-release | ^21.0.0 | configurado, sem uso |
| Package Manager | npm | — | inferido |

### Tipo de Repositório

- **Tipo:** Monopacote (single package)
- **Output:** ESM (`dist/index.esm.js`) + CJS (`dist/index.js`) + Types (`dist/index.d.ts`)
- **Bundle size limit:** 50kb (configurado via bundlesize)
- **Estado do dist/:** ⚠️ Não gerado — build nunca executado

---

## Estrutura Real do Projeto

```
STAGETEK-DESIGN-SYSTEM-V2/
├── src/
│   ├── index.ts                    # Entry point → re-exporta components/
│   ├── components/
│   │   ├── index.ts                # Re-exporta atoms + molecules + organisms
│   │   ├── atoms/                  # 10 componentes (nível folha)
│   │   │   ├── Badge/              # CSS plain (.css)
│   │   │   ├── Button/             # CSS Modules (.module.css) ← INCONSISTENTE
│   │   │   ├── Card/               # CSS Modules (.module.css) ← INCONSISTENTE
│   │   │   ├── Dropdown/           # CSS plain (.css)
│   │   │   ├── Icon/               # CSS plain (.css)
│   │   │   ├── Input/              # CSS Modules (.module.css) ← INCONSISTENTE
│   │   │   ├── Label/              # CSS plain (.css)
│   │   │   ├── LoadingSpinner/     # CSS plain (.css)
│   │   │   ├── Modal/              # CSS plain (.css)
│   │   │   └── Toast/              # CSS plain (.css)
│   │   ├── molecules/              # 8 componentes (combinam atoms)
│   │   │   ├── Accordion/          # CSS plain
│   │   │   ├── Breadcrumb/         # CSS plain
│   │   │   ├── ColorSwatch/        # CSS plain
│   │   │   ├── FormField/          # CSS plain
│   │   │   ├── Navigation/         # CSS plain
│   │   │   ├── Pagination/         # CSS plain
│   │   │   ├── SearchBar/          # CSS plain
│   │   │   └── Tabs/               # CSS plain
│   │   └── organisms/              # 4 componentes (features completas)
│   │       ├── ColorPalette/       # CSS plain
│   │       ├── DataTable/          # CSS plain
│   │       ├── Footer/             # CSS plain
│   │       └── Header/             # CSS plain
│   ├── hooks/                      # ⚠️ VAZIO — declarado mas sem conteúdo
│   ├── styles/
│   │   ├── index.css               # Imports globals + CSS Modules ← BUG (ver débitos)
│   │   ├── tokens.css              # Design tokens CSS vars ✅ bem estruturado
│   │   └── animations.css          # Keyframes e utilitários de animação
│   ├── tokens/                     # ⚠️ VAZIO — declarado mas sem conteúdo
│   └── utils/                      # ⚠️ VAZIO — declarado mas sem conteúdo
│
├── docs/
│   ├── PRD-STAGETEK-DESIGN-SYSTEM.md   # PRD do produto (draft)
│   ├── DIRECTORY-STRUCTURE-OVERVIEW.md
│   └── components/                     # Docs de componentes (conteúdo a verificar)
│
├── stories/
│   └── Icon.stories.ts             # ⚠️ ÚNICA story existente de 22 componentes
│
├── .storybook/
│   └── main.ts
│
│   # ⚠️ ARQUIVOS SOLTOS NA RAIZ (protótipos não organizados):
├── dashboard-crm.html
├── dashboard-components.css
├── dark-mode.js
├── debug-test.html
├── dev-showcase.html
├── dev-showcase-corporate.html
├── example-landing-page.html
├── image-system-demo.html
├── stagetek-design-system.css      # CSS autônomo (duplica tokens?)
├── stagetek-image-system.js
├── stagetek-navbar.html
├── starter-template.html
├── visual-audit.js
├── quick-screenshot.js
├── capture-screenshot.py
└── test-compilation.tsx

```

---

## Padrão de Componente (Real)

Cada componente segue estrutura consistente:

```
ComponentName/
├── ComponentName.tsx    # Implementação React + TypeScript
├── ComponentName.css    # Estilos (ou .module.css — ver inconsistência)
└── index.ts             # Re-export: export { ComponentName } from './ComponentName'
```

**Exemplo de implementação (Button.tsx):**

```tsx
// Padrão atual: string concatenation para classes
const baseClasses = 'btn';
const variantClasses = { primary: 'btn-primary', outline: 'btn-outline', ghost: 'btn-ghost' };
const sizeClasses = { sm: 'btn-sm', md: 'btn-md', lg: 'btn-lg' };

return (
  <button className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
    {children}
  </button>
);
```

⚠️ **Problema:** Sem biblioteca de composição de classes (`clsx`/`classnames`). String concatenation simples pode gerar espaços extras ou classes `undefined`.

---

## Design Tokens (Estado Real)

**Localização:** `src/styles/tokens.css` — bem estruturado com CSS custom properties.

### Cores de Marca

| Token | Valor | Uso |
|-------|-------|-----|
| `--stagetek-red-primary` | `#e90101` | Principal / CTAs |
| `--stagetek-red-medium` | `#862128` | Secundário |
| `--stagetek-red-dark` | `#63141a` | Dark / accent |
| `--stagetek-white` | `#fbfafb` | Backgrounds |
| `--stagetek-black` | `#000000` | Texto |
| `--stagetek-gray` | `#727272` | Texto secundário |
| `--stagetek-gray-light` | `#323132` | Variante gray |

### Tokens Funcionais

- **Tipografia:** 10 tamanhos (xs → 6xl), 7 pesos, 4 line-heights
- **Espaçamento:** Escala 8px (space-0 → space-32)
- **Border radius:** 8 valores (none → full)
- **Sombras:** 7 níveis (sm → inner)
- **Transições:** 3 velocidades (fast/base/slow)
- **Z-Index:** Escala semântica (dropdown → tooltip)
- **Breakpoints:** 5 (sm: 640px → 2xl: 1536px)

### Tipografia de Marca

| Fonte | Uso | Fallback |
|-------|-----|---------|
| `Artpast` | Headers / Branding | `Arial Black` |
| `Microgramma Extended Bold` | UI / Interface | `Arial Black` |
| `Proxima Nova` | Body / Conteúdo | `Arial` |
| `Nextra` | Itálico especial | `Arial` |

⚠️ **Problema:** Fontes customizadas referenciadas no CSS mas **não há `@font-face` declarations** nem arquivos de fonte no projeto. Depende de instalação externa.

---

## Débitos Técnicos Identificados

### CRÍTICO

| ID | Débito | Localização | Impacto |
|----|--------|-------------|---------|
| TD-001 | **Zero testes** — jest + testing-library instalados mas 0 arquivos `.test.tsx` | `src/components/**` | Regressions invisíveis a cada mudança |
| TD-002 | **Storybook sem stories** — apenas `Icon.stories.ts` de 22 componentes | `stories/` | Documentação visual inexistente; adoção bloqueada |
| TD-003 | **dist/ não gerada** — biblioteca nunca foi buildada/validada | raiz | Package inutilizável sem build |

### ALTO

| ID | Débito | Localização | Impacto |
|----|--------|-------------|---------|
| TD-004 | **Inconsistência CSS** — 3 atoms usam CSS Modules, 7 atoms + todas molecules/organisms usam CSS plain | `src/components/atoms/` | Dois sistemas paralelos sem regra; manutenção confusa |
| TD-005 | **Bug `src/styles/index.css`** — importa arquivos `.module.css` via `@import` (CSS Modules devem ser importados em JS) | `src/styles/index.css` | Pode causar falha de build ou estilos não aplicados |
| TD-006 | **Fontes de marca sem @font-face** — `Artpast`, `Microgramma Extended Bold` não declaradas | `src/styles/tokens.css` | Fallback silencioso para Arial; identidade visual quebrada |
| TD-007 | **`src/tokens/`, `src/utils/`, `src/hooks/` vazios** — estrutura declarada mas sem implementação | `src/` | Imports futuros vão falhar; confusão sobre onde colocar código |

### MÉDIO

| ID | Débito | Localização | Impacto |
|----|--------|-------------|---------|
| TD-008 | **Arquivos protótipo soltos na raiz** — 13+ arquivos HTML/JS/CSS/PY de POCs | raiz | Poluição de projeto; confusão sobre o que é "oficial" |
| TD-009 | **Sem `clsx`/`classnames`** — string concatenation para classes | `Button.tsx` e outros | Bugs sutis com classes undefined/undefined |
| TD-010 | **Vite 4** — versão desatualizada (Vite 6 disponível) | `package.json` | Sem features modernas; vulnerabilidades potenciais |
| TD-011 | **1 único commit** — sem histórico de desenvolvimento | `.git/` | Impossível rastrear evolução; rollback impossível |

### BAIXO

| ID | Débito | Localização | Impacto |
|----|--------|-------------|---------|
| TD-012 | **Multi-IDE config overhead** — `.claude/`, `.cursor/`, `.codex/`, `.gemini/`, `.antigravity/` | raiz | 5 sistemas de AI config; peso de manutenção |
| TD-013 | **`AGENTS.md` não versionado** | raiz | Configuração de agentes não persistida no git |

---

## Integração e Consumo

### Como a Library é Consumida

```bash
npm install @stagetek/design-system
```

```tsx
import { Button, Card, Input } from '@stagetek/design-system';
// ou tree-shaken:
import { Button } from '@stagetek/design-system';
```

### Integração com Estilos

O consumidor precisa importar o CSS separadamente:

```tsx
import '@stagetek/design-system/dist/index.css';
```

⚠️ **Não verificado** — comportamento real depende da vite config de library mode (não lida).

---

## Desenvolvimento Local

```bash
npm run dev           # Servidor de desenvolvimento (porta 3000)
npm run storybook     # Storybook (porta 6006)
npm run build         # Build da library → dist/
npm run type-check    # Validação TypeScript
npm run lint          # ESLint
npm test              # Jest (⚠️ sem testes para executar)
```

---

## Testing Reality

| Tipo | Estado | Ferramentas Instaladas |
|------|--------|----------------------|
| Unit/Component | ❌ Zero testes | Jest + Testing Library |
| Visual | 🟡 1 story (Icon) | Storybook 8.6 |
| E2E | ❌ Sem configuração | Playwright |
| Manual | ✅ HTMLs de protótipo na raiz | — |

---

## Workarounds e Gotchas

1. **CSS Modules vs CSS plain:** Não existe regra documentada sobre quando usar cada um. Button/Card/Input usam Modules, o resto não. Decisão aparentemente arbitrária.

2. **Fontes:** As fontes de marca (`Artpast`, `Microgramma`) precisam estar instaladas no sistema operacional ou carregadas via CDN externo pelo projeto consumidor. A library não as distribui.

3. **`src/styles/index.css`:** O arquivo importa `.module.css` via `@import` CSS — isso é tecnicamente incorreto. CSS Modules são processados pelo bundler JavaScript, não pelo processador CSS. Pode funcionar com Vite por coincidência, mas é um padrão incorreto.

4. **Protótipos HTML na raiz:** Os arquivos `dashboard-crm.html`, `dev-showcase.html`, etc. são provavelmente POCs criados para validação visual. Não fazem parte da library publicada (o `files` no `package.json` só inclui `dist/` e `README.md`), mas poluem o repositório.

---

## Restrições e Constraints

- **React peer dependency:** `>=16.8.0` — suporta React 16, 17 e 18
- **TypeScript strict:** Ativo — qualquer novo código deve passar em strict mode
- **Bundle size:** Limite de 50kb gzipped (bundlesize configurado)
- **Protocol Notecraft™:** Atoms ≤20 linhas, Molecules ≤35, Organisms ≤50 (CLAUDE.md)
- **Sem SSR:** Library puramente client-side (sem Next.js server components)

---

## Inventário Completo de Componentes

| Camada | Componente | CSS Style | Testado | Story |
|--------|-----------|-----------|---------|-------|
| Atom | Badge | plain | ❌ | ❌ |
| Atom | Button | **module** | ❌ | ❌ |
| Atom | Card | **module** | ❌ | ❌ |
| Atom | Dropdown | plain | ❌ | ❌ |
| Atom | Icon | plain | ❌ | ✅ |
| Atom | Input | **module** | ❌ | ❌ |
| Atom | Label | plain | ❌ | ❌ |
| Atom | LoadingSpinner | plain | ❌ | ❌ |
| Atom | Modal | plain | ❌ | ❌ |
| Atom | Toast | plain | ❌ | ❌ |
| Molecule | Accordion | plain | ❌ | ❌ |
| Molecule | Breadcrumb | plain | ❌ | ❌ |
| Molecule | ColorSwatch | plain | ❌ | ❌ |
| Molecule | FormField | plain | ❌ | ❌ |
| Molecule | Navigation | plain | ❌ | ❌ |
| Molecule | Pagination | plain | ❌ | ❌ |
| Molecule | SearchBar | plain | ❌ | ❌ |
| Molecule | Tabs | plain | ❌ | ❌ |
| Organism | ColorPalette | plain | ❌ | ❌ |
| Organism | DataTable | plain | ❌ | ❌ |
| Organism | Footer | plain | ❌ | ❌ |
| Organism | Header | plain | ❌ | ❌ |
| **Total** | **22** | | **0/22** | **1/22** |

---

*Documento gerado automaticamente — Brownfield Discovery Fase 1*
*STAGETEK Design System V2 | @architect via aiox-master*
