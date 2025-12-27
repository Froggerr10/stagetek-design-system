# STAGETEK Design System - Implementation Decision Tree

## Start Here: What are you building?

```
┌─────────────────────────────────────────────────────────────────┐
│                     IMPLEMENTATION DECISION TREE                 │
└─────────────────────────────────────────────────────────────────┘

START: What type of project are you working on?
  │
  ├─ Just learning / testing?
  │  └─→ USE: Starter Template (1 min setup)
  │      FILE: starter-template.html
  │      COMPLEXITY: ⭐ (Very Easy)
  │      BEST FOR: Quick tests, learning, demos
  │
  ├─ Single marketing/landing page?
  │  │
  │  ├─ Need to edit/customize heavily?
  │  │  └─→ USE: Copy from Showcase (2-3 min setup)
  │  │      FILE: dev-showcase-corporate.html (copy <style> block)
  │  │      COMPLEXITY: ⭐⭐ (Easy)
  │  │      BEST FOR: One-off pages, no external files
  │  │
  │  └─ Standard implementation?
  │     └─→ USE: Link CSS Library (2 min setup)
  │         FILES: stagetek-design-system.css + dark-mode.js
  │         COMPLEXITY: ⭐ (Very Easy)
  │         BEST FOR: Clean, maintainable single pages
  │
  ├─ Multi-page website (5+ pages)?
  │  └─→ USE: Link CSS Library (2 min setup)
  │      FILES: stagetek-design-system.css + dark-mode.js
  │      STRUCTURE:
  │        project/
  │        ├── css/
  │        │   └── stagetek-design-system.css
  │        ├── js/
  │        │   └── dark-mode.js
  │        ├── index.html
  │        ├── about.html
  │        └── contact.html
  │      COMPLEXITY: ⭐⭐ (Easy)
  │      BEST FOR: Reusable across pages, easy updates
  │
  ├─ React / Vue / Angular application?
  │  │
  │  ├─ Using npm / build tools?
  │  │  └─→ USE: NPM Package (15 min setup)
  │  │      INSTALL: npm install @stagetek/design-system
  │  │      IMPORT: import '@stagetek/design-system/dist/styles.css'
  │  │      COMPLEXITY: ⭐⭐⭐ (Moderate)
  │  │      BEST FOR: Production apps, tree-shaking, TypeScript
  │  │
  │  └─ Simple setup without build tools?
  │     └─→ USE: Link CSS Library
  │         FILES: stagetek-design-system.css in public folder
  │         COMPLEXITY: ⭐⭐ (Easy)
  │         BEST FOR: Quick prototypes, Vite projects
  │
  ├─ Enterprise application?
  │  └─→ USE: NPM Package + Design Tokens (30 min setup)
  │      SETUP:
  │        1. npm install @stagetek/design-system
  │        2. Import CSS in main entry file
  │        3. Create custom theme with token overrides
  │        4. Set up Storybook (optional)
  │      COMPLEXITY: ⭐⭐⭐⭐ (Advanced)
  │      BEST FOR: Large teams, scalability, customization
  │
  └─ WordPress / CMS / No-code platform?
     └─→ USE: Link CSS Library (CDN or upload)
         METHODS:
           A. Upload stagetek-design-system.css to theme
           B. Use CDN link (if available)
           C. Add via theme customizer
         COMPLEXITY: ⭐⭐ (Easy)
         BEST FOR: CMS platforms, limited code access
```

---

## Implementation Comparison Matrix

| Factor | Starter Template | Copy Showcase | Link CSS Library | NPM Package |
|--------|-----------------|---------------|------------------|-------------|
| **Setup Time** | 1 min | 3 min | 2 min | 15 min |
| **Complexity** | ⭐ Very Easy | ⭐⭐ Easy | ⭐⭐ Easy | ⭐⭐⭐ Moderate |
| **File Size** | Large (inline) | Large (inline) | 40KB external | Tree-shakeable |
| **Maintainability** | Low | Low | High | Very High |
| **Updates** | Manual copy | Manual copy | Replace file | npm update |
| **Multi-page** | ❌ No | ❌ No | ✅ Yes | ✅ Yes |
| **Build Tools** | ❌ Not needed | ❌ Not needed | ❌ Not needed | ✅ Required |
| **TypeScript** | ❌ No | ❌ No | ⚠️ Partial | ✅ Full |
| **Customization** | ⚠️ Limited | ✅ Full (inline) | ⚠️ External file | ✅ Import-based |
| **Best For** | Learning | Single pages | Most projects | Production apps |

---

## Quick Decision Flowchart

```
Do you have < 5 minutes?
  │
  ├─ YES → Are you just learning?
  │        │
  │        ├─ YES → Starter Template
  │        └─ NO  → Link CSS Library
  │
  └─ NO  → Building a production app?
           │
           ├─ YES → Do you use React/Vue/Angular?
           │        │
           │        ├─ YES → NPM Package
           │        └─ NO  → Link CSS Library
           │
           └─ NO  → Copy from Showcase
```

---

## Setup Instructions by Method

### Method 1: Starter Template (1 min)

**When to use**: Learning, quick demos, prototypes

**Steps**:
1. Open `starter-template.html`
2. Save as `index.html`
3. Edit content
4. Done!

**Pros**: Immediate start, everything included
**Cons**: Large file, hard to update, single page only

---

### Method 2: Copy from Showcase (3 min)

**When to use**: Single pages, full control, no external files

**Steps**:
1. Open `dev-showcase-corporate.html`
2. Copy lines 7-1500 (entire `<style>` block)
3. Paste into your HTML `<head>`
4. Use components from showcase

**Pros**: No external files, full customization
**Cons**: Large HTML, hard to maintain, duplicated across pages

---

### Method 3: Link CSS Library (2 min) ⭐ RECOMMENDED

**When to use**: Most projects, multi-page sites, production

**Steps**:
```html
<!DOCTYPE html>
<html lang="pt-BR" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Project</title>

    <!-- Link CSS Library -->
    <link rel="stylesheet" href="css/stagetek-design-system.css">
</head>
<body>
    <div class="container">
        <h1 class="heading-1">Hello World</h1>
        <button class="btn btn-primary">Click Me</button>
    </div>

    <!-- Optional: Dark Mode -->
    <script src="js/dark-mode.js"></script>
</body>
</html>
```

**File Structure**:
```
project/
├── css/
│   └── stagetek-design-system.css
├── js/
│   └── dark-mode.js
└── index.html
```

**Pros**: Clean, maintainable, reusable, easy updates
**Cons**: Requires file linking (minimal)

---

### Method 4: NPM Package (15 min)

**When to use**: React/Vue/Angular, build tools, TypeScript, enterprise

**Steps**:
```bash
# Install package
npm install @stagetek/design-system

# In your main entry file (e.g., App.tsx)
import '@stagetek/design-system/dist/styles.css';

# Use components
function App() {
  return (
    <div className="container">
      <h1 className="heading-1">Hello World</h1>
      <button className="btn btn-primary">Click Me</button>
    </div>
  );
}
```

**Pros**: Tree-shaking, TypeScript, npm updates, scalable
**Cons**: Requires build tools, longer setup

---

## Feature Comparison

| Feature | Starter | Showcase | CSS Library | NPM Package |
|---------|---------|----------|-------------|-------------|
| Dark Mode | ✅ Built-in | ✅ Built-in | ✅ Via JS file | ✅ Import |
| Responsive | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| All Components | ✅ Examples | ✅ All shown | ✅ All available | ✅ All available |
| TypeScript | ❌ No | ❌ No | ⚠️ CSS vars | ✅ Full types |
| Hot Reload | ❌ No | ❌ No | ⚠️ Manual | ✅ Yes (HMR) |
| Version Control | ⚠️ Large file | ⚠️ Large file | ✅ Separate | ✅ Package.json |
| Team Collaboration | ⚠️ Hard | ⚠️ Hard | ✅ Easy | ✅ Easy |

---

## Common Scenarios & Recommendations

### Scenario 1: "I'm learning the design system"
**Recommendation**: Starter Template
**Why**: Immediate start, see everything working, no setup

### Scenario 2: "I need a landing page for a client"
**Recommendation**: Link CSS Library
**Why**: Professional, maintainable, easy to update

### Scenario 3: "I'm building a 10-page marketing site"
**Recommendation**: Link CSS Library
**Why**: Reuse across pages, single source of truth

### Scenario 4: "I'm building a React dashboard app"
**Recommendation**: NPM Package
**Why**: Modern workflow, TypeScript support, tree-shaking

### Scenario 5: "I need a prototype for tomorrow's meeting"
**Recommendation**: Starter Template or Example Landing Page
**Why**: Ready to use, copy-paste, looks professional

### Scenario 6: "I'm a WordPress developer"
**Recommendation**: Link CSS Library (upload to theme)
**Why**: Works with any CMS, no build tools needed

### Scenario 7: "I'm building a SaaS application"
**Recommendation**: NPM Package + Custom Theme
**Why**: Scalable, customizable, professional workflow

---

## Migration Path

If you start with one method and need to upgrade later:

```
Starter Template
  ↓ (Extract CSS to external file)
Link CSS Library
  ↓ (Set up build tools)
NPM Package
  ↓ (Customize tokens)
Custom Design System
```

**It's OK to start simple and upgrade later!**

---

## Which Files Do I Need?

### Minimum Setup (Any Project)
```
✅ stagetek-design-system.css  (Required)
```

### Recommended Setup
```
✅ stagetek-design-system.css  (Required)
✅ dark-mode.js                (Optional but recommended)
```

### For Reference/Learning
```
✅ IMPLEMENTATION-GUIDE.md     (Primary docs)
✅ QUICK-REFERENCE.md          (Cheat sheet)
✅ example-landing-page.html   (Examples)
```

### For Development
```
✅ starter-template.html       (Quick start)
✅ dev-showcase-corporate.html (All components)
```

---

## Final Recommendation

**For 90% of projects, use Method 3: Link CSS Library**

It provides the best balance of:
- Easy setup (2 minutes)
- Professional workflow
- Maintainability
- No dependencies
- Works everywhere

**Start here unless you have a specific reason not to.**

---

## Next Steps

1. **Choose your method** from the decision tree above
2. **Follow the setup steps** for your chosen method
3. **Reference IMPLEMENTATION-GUIDE.md** for complete docs
4. **Use QUICK-REFERENCE.md** while coding
5. **Study example-landing-page.html** for patterns

---

## Still Unsure?

**Default Answer**: Use Link CSS Library (Method 3)

**Questions to Ask Yourself**:

1. Do I have more than 1 hour? → YES: Use NPM Package | NO: Use Link CSS Library
2. Am I using React/Vue/Angular? → YES: Use NPM Package | NO: Use Link CSS Library
3. Is this just for learning? → YES: Use Starter Template | NO: Use Link CSS Library
4. Do I need to customize heavily? → YES: Copy Showcase or NPM | NO: Use Link CSS Library
5. Is this a one-time project? → YES: Copy Showcase | NO: Use Link CSS Library

**When in doubt, choose Link CSS Library (Method 3)** ✅

---

**Version**: 2.0.0 | **Updated**: 2025-09-29