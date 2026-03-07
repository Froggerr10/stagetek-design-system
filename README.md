# STAGETEK Design System V2
## Clean Architecture - Protocol Notecraft™ Compliant

---

## 🏗️ **Estrutura do Projeto**

```
STAGETEK-DESIGN-SYSTEM-V2/
├── .claude/                    # Claude AI Configuration
│   ├── mcp.json               # Model Context Protocol servers  
│   ├── agents/                # Agent configurations
│   │   ├── product-manager-config.md
│   │   ├── technical-writer-config.md
│   │   └── qa-testing-expert-config.md
│   └── NOTECRAFT-PROTOCOL-MANDATORY.md
├── src/                       # Source Code (Protocol Compliant)
│   ├── components/            # Atomic Design Components
│   │   ├── atoms/            # ≤ 20 lines - Basic elements
│   │   ├── molecules/        # ≤ 35 lines - Component combinations  
│   │   ├── organisms/        # ≤ 50 lines - Complex components
│   │   └── templates/        # ≤ 30 lines - Layout containers
│   ├── tokens/               # Design Tokens
│   │   ├── colors.ts         # STAGETEK color palette
│   │   ├── typography.ts     # Font definitions
│   │   ├── spacing.ts        # Spacing scale
│   │   └── index.ts          # Token exports
│   ├── hooks/                # Custom React Hooks
│   │   ├── useStagetkTheme.ts
│   │   ├── useDesignSystem.ts
│   │   └── useAccessibility.ts
│   └── utils/                # Utility Functions
├── docs/                     # Documentation
│   ├── PRD-STAGETEK-DESIGN-SYSTEM.md
│   ├── getting-started.md
│   ├── components/           # Component documentation
│   └── migration/            # Upgrade guides
├── public/                   # Static Assets
│   ├── assets/               # Images, fonts, icons
│   └── logos/               # STAGETEK brand assets
├── dev-showcase.html         # Interactive Component Showcase
├── package.json             # Project Dependencies
├── tsconfig.json           # TypeScript Configuration
├── jest.config.js          # Testing Configuration
└── CLAUDE.md               # Claude AI Setup Guide
```

---

## 📦 **Peer Dependencies**

This library requires the following peer dependencies to be installed in your project:

```bash
npm install react react-dom \
  @radix-ui/react-dialog \
  @radix-ui/react-select \
  @radix-ui/react-checkbox \
  @radix-ui/react-radio-group \
  @radix-ui/react-label \
  @radix-ui/react-separator
```

| Package | Version | Required |
|---------|---------|----------|
| `react` | `>=16.8.0` | ✅ |
| `react-dom` | `>=16.8.0` | ✅ |
| `@radix-ui/react-dialog` | `>=1.0.0` | ✅ Modal |
| `@radix-ui/react-select` | `>=2.0.0` | ✅ Select/Combobox |
| `@radix-ui/react-checkbox` | `>=1.0.0` | ✅ Checkbox |
| `@radix-ui/react-radio-group` | `>=1.0.0` | ✅ RadioGroup |
| `@radix-ui/react-label` | `>=2.0.0` | ✅ Label |
| `@radix-ui/react-separator` | `>=1.0.0` | Optional |

Radix UI primitives are used for accessible overlays and form controls (WCAG 2.1 AA). They are externalized — not bundled — keeping the library lightweight.

---

## 🎯 **Design Principles**

### **Protocol Notecraft™ Compliance**
- **Responsabilidade Única:** Each file does ONE thing only
- **Line Limits:** Strict limits per component type
- **Atomic Structure:** Components organized by complexity
- **TypeScript First:** Full type safety and interfaces

### **STAGETEK Brand Standards**
- **Primary Color:** #e90101 (STAGETEK Red)
- **Typography:** Artpast, Microgramma Extended Bold, Proxima Nova
- **Accessibility:** WCAG 2.1 AA compliance
- **Performance:** Core Web Vitals optimization

---

## 🚀 **Quick Start**

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test

# Build for production  
npm run build
```

---

## 📊 **Project Status**

### **Completed Components**
- ✅ Button (Primary, Outline, Secondary)
- ✅ Input (Text, Password, Number)  
- ✅ Card (with hover effects)
- ✅ Icon (Multiple sizes XS-XL)
- ✅ Dropdown (Enhanced states)

### **In Development**
- 🔄 Modal, Tooltip, Badge
- 🔄 SearchInput, FormField
- 🔄 Pagination, Breadcrumb

### **Planned Components**
- ⏳ DataTable, Charts
- ⏳ File Upload, Date Picker
- ⏳ Command Palette, Navigation

---

## 👥 **Team & Agents**

### **AI Agents Configured**
- **@product-manager-expert** - Strategy and roadmap
- **@technical-writer-expert** - Documentation
- **@qa-testing-expert** - Quality assurance
- **@frontend-ux-ui-expert** - Design and UX

### **Usage**
```bash
@product-manager-expert "evaluate current MVP progress"
@technical-writer-expert "document Button component"
@qa-testing-expert "validate Dropdown accessibility"
```

---

## 📈 **Success Metrics**

- **Development Speed:** 60% reduction in interface development time
- **Code Quality:** 90%+ test coverage, 0 lint violations
- **Performance:** Bundle size < 50kb gzipped
- **Accessibility:** WCAG 2.1 AA compliance
- **Brand Consistency:** 100% STAGETEK standard adherence

---

**Version:** 2.0.0  
**Status:** Active Development  
**License:** MIT  
**Maintainer:** STAGETEK Engineering Team