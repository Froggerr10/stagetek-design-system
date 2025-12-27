# STAGETEK Design System - Implementation Guide

## Quick Navigation
- [Setup Options](#setup-options)
- [Quick Start (5 Minutes)](#quick-start-5-minutes)
- [Component Reference](#component-reference)
- [Best Practices](#best-practices)
- [Integration Examples](#integration-examples)

---

## Setup Options

### Decision Tree: Which Implementation Method?

```
Are you building...
├── A simple landing page or static site?
│   → Option A: Copy from Showcase (Fastest)
│
├── Multiple pages with shared styles?
│   → Option B: Extract CSS Library (Recommended)
│
├── A React/Vue/Angular application?
│   → Option C: NPM Package (Production Ready)
│
└── Prototyping or learning?
    → Option D: Use Starter Template (Easiest)
```

### Option A: Copy from Showcase (Fastest - 2 mins)
**Best for**: Single pages, quick prototypes, marketing pages

**Pros**:
- No build process
- Works immediately
- Copy-paste ready
- Zero dependencies

**Cons**:
- Duplicated code across pages
- Harder to maintain
- Large HTML files

**Steps**:
1. Copy `<style>` block from `dev-showcase-corporate.html` (lines 7-1500)
2. Paste into your HTML `<head>`
3. Start using components

---

### Option B: Extract CSS Library (Recommended - 10 mins)
**Best for**: Multi-page sites, maintainable projects, teams

**Pros**:
- Clean separation of concerns
- Reusable across pages
- Easy to update
- Version control friendly

**Cons**:
- Requires linking CSS file
- Slight initial setup

**Steps**:
1. Use `stagetek-design-system.css` (provided below)
2. Link in your HTML: `<link rel="stylesheet" href="path/to/stagetek-design-system.css">`
3. Optional: Add dark mode JS snippet

**File Structure**:
```
your-project/
├── css/
│   └── stagetek-design-system.css  (extracted library)
├── js/
│   └── dark-mode.js  (optional)
├── index.html
└── about.html
```

---

### Option C: NPM Package (Production Ready - 15 mins)
**Best for**: React/Vue/Angular apps, TypeScript projects, enterprise

**Pros**:
- Tree-shakable components
- TypeScript support
- npm version management
- Built-in React components

**Cons**:
- Requires build tools
- Learning curve for component APIs
- Need Node.js/npm

**Installation**:
```bash
npm install @stagetek/design-system
```

**Usage**:
```tsx
// React example
import { Button, Card, Input } from '@stagetek/design-system';
import '@stagetek/design-system/dist/styles.css';

function App() {
  return (
    <div>
      <Button variant="primary">Click Me</Button>
      <Card>Content here</Card>
    </div>
  );
}
```

---

### Option D: Starter Template (Easiest - 1 min)
**Best for**: Learning, quick tests, demos

**Pros**:
- Immediate start
- Shows best practices
- Includes examples
- Dark mode ready

**Cons**:
- Limited customization starting point
- Need to expand from template

**Steps**:
1. Copy `starter-template.html` (provided below)
2. Open in browser
3. Replace example content with yours

---

## Quick Start (5 Minutes)

### Method 1: Using the Starter Template

1. **Download the starter template** (see `starter-template.html` below)
2. **Save as `index.html`**
3. **Open in browser**
4. **Start building!**

### Method 2: Manual Setup

**Step 1**: Create HTML file with base structure
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My STAGETEK Page</title>
    <link rel="stylesheet" href="css/stagetek-design-system.css">
</head>
<body>
    <div class="container">
        <h1 class="heading-1">Hello STAGETEK</h1>
    </div>
</body>
</html>
```

**Step 2**: Add the design system CSS (link to extracted file)

**Step 3**: Start using components from the reference below

---

## Component Reference

### 1. Buttons

#### Primary Button
```html
<button class="btn btn-primary">Primary Action</button>
```

#### Outline Button
```html
<button class="btn btn-outline">Secondary Action</button>
```

#### Secondary Button
```html
<button class="btn btn-secondary">Tertiary Action</button>
```

**Variants**: `btn-primary`, `btn-outline`, `btn-secondary`
**Modifiers**: Add `disabled` attribute for disabled state

---

### 2. Form Inputs

#### Text Input
```html
<div class="form-group">
    <label class="form-label">Email Address</label>
    <input type="email" class="input" placeholder="you@example.com">
</div>
```

#### Input with Validation
```html
<!-- Success State -->
<input type="text" class="input input-success" value="Valid input">

<!-- Error State -->
<input type="text" class="input input-error" value="Invalid input">
```

**States**: Default, `:focus`, `:disabled`, `.input-success`, `.input-error`

---

### 3. Cards

#### Basic Card
```html
<div class="card">
    <h3 class="heading-4">Card Title</h3>
    <p class="body-base">Card content goes here.</p>
</div>
```

#### Metric Card (Colored)
```html
<div class="card card-metric">
    <div class="metric-value" style="font-size: var(--font-size-4xl); font-weight: var(--font-weight-bold);">
        127
    </div>
    <div class="metric-label" style="font-size: var(--font-size-sm); margin-top: var(--space-2);">
        Total Users
    </div>
</div>
```

**Variants**: `.card` (default), `.card-metric` (colored with red background)

---

### 4. Typography

#### Headings
```html
<h1 class="heading-1">Main Title</h1>
<h2 class="heading-2">Section Title</h2>
<h3 class="heading-3">Subsection</h3>
<h4 class="heading-4">Small Heading</h4>
```

#### Body Text
```html
<p class="body-large">Large body text</p>
<p class="body-base">Regular body text</p>
<p class="body-small">Small body text</p>
<p class="caption">Caption or meta text</p>
```

#### Brand Fonts
```html
<h1 class="font-artpast">STAGETEK Brand</h1>
<h2 class="font-microgramma">UI Headers</h2>
<p class="font-proxima">Body content</p>
```

---

### 5. Layout Grid

#### Auto-Responsive Grid
```html
<div class="grid-auto">
    <div class="card">Item 1</div>
    <div class="card">Item 2</div>
    <div class="card">Item 3</div>
</div>
```

#### Fixed Column Grids
```html
<!-- 2 Columns -->
<div class="grid-2">
    <div class="card">Left</div>
    <div class="card">Right</div>
</div>

<!-- 3 Columns -->
<div class="grid-3">
    <div class="card">One</div>
    <div class="card">Two</div>
    <div class="card">Three</div>
</div>
```

**Responsive**: Automatically collapses to single column on mobile

---

### 6. Colors

#### Text Colors
```html
<p class="text-red-primary">Primary red text</p>
<p class="text-red-dark">Dark red text</p>
<p class="text-gray">Gray text</p>
```

#### Background Colors
```html
<div class="bg-red-primary">Primary background</div>
<div class="bg-red-dark">Dark background</div>
<div class="bg-gradient-red">Gradient background</div>
```

**Available Colors**:
- `text-red-primary` / `bg-red-primary` (#e90101)
- `text-red-medium` / `bg-red-medium` (#862128)
- `text-red-dark` / `bg-red-dark` (#63141a)
- `text-gray` / `bg-gray` (#727272)
- `text-black` / `bg-black` (#000000)
- `text-white` / `bg-white` (#fbfafb)

---

### 7. Dark Mode Toggle

```html
<!-- Dark Mode Toggle Button -->
<button id="dark-mode-toggle" class="btn btn-outline"
        style="position: fixed; top: 20px; right: 20px; z-index: 1000;">
    Toggle Dark Mode
</button>

<script>
document.getElementById('dark-mode-toggle').addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('stagetek-theme', newTheme);
});

// Load saved theme
const savedTheme = localStorage.getItem('stagetek-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
</script>
```

---

### 8. Navigation Bar

```html
<nav class="navbar">
    <div class="navbar-content">
        <div class="navbar-brand">
            <span class="brand-text">STAGETEK</span>
        </div>
        <ul class="navbar-nav">
            <li><a href="#home" class="active">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </div>
</nav>
```

---

### 9. Data Table

```html
<div class="table-container">
    <table class="data-table">
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>John Doe</td>
                <td>john@example.com</td>
                <td><span class="badge badge-success">Active</span></td>
            </tr>
            <tr>
                <td>Jane Smith</td>
                <td>jane@example.com</td>
                <td><span class="badge badge-warning">Pending</span></td>
            </tr>
        </tbody>
    </table>
</div>
```

---

### 10. Utility Classes

#### Spacing
```html
<div class="m-4">Margin 16px</div>
<div class="p-8">Padding 32px</div>
```

#### Hover Effects
```html
<div class="card hover-lift">Lifts on hover</div>
<button class="btn btn-primary hover-glow">Glows on hover</button>
```

#### Animations
```html
<div class="fade-in visible">Fades in smoothly</div>
<div class="slide-in-left visible">Slides from left</div>
```

---

## Best Practices

### 1. File Structure (Recommended)

```
project-root/
├── assets/
│   ├── css/
│   │   ├── stagetek-design-system.css  (core design system)
│   │   └── custom.css                  (your overrides)
│   ├── js/
│   │   ├── dark-mode.js
│   │   └── app.js
│   └── images/
│       └── logo.svg
├── pages/
│   ├── index.html
│   ├── about.html
│   └── contact.html
└── README.md
```

---

### 2. CSS Organization

**Load Order**:
```html
<head>
    <!-- 1. Design System (base) -->
    <link rel="stylesheet" href="assets/css/stagetek-design-system.css">

    <!-- 2. Your Custom Styles (overrides) -->
    <link rel="stylesheet" href="assets/css/custom.css">
</head>
```

**Custom Overrides Example** (`custom.css`):
```css
/* Override design tokens if needed */
:root {
    --custom-spacing: 40px;
}

/* Add custom component styles */
.my-custom-component {
    background: var(--stagetek-red-primary);
    padding: var(--space-6);
    border-radius: var(--radius-lg);
}

/* Extend existing components */
.btn-custom {
    background: linear-gradient(135deg,
        var(--stagetek-red-dark),
        var(--stagetek-red-primary)
    );
}
```

---

### 3. Component Naming Conventions

**Follow BEM-inspired naming**:
```html
<!-- Block -->
<div class="card">
    <!-- Element -->
    <h3 class="card-title">Title</h3>
    <p class="card-body">Content</p>
</div>

<!-- Modifier -->
<div class="card card-metric">
    <!-- Metric variant -->
</div>
```

**Use semantic class names**:
```html
<!-- Good: Semantic -->
<button class="btn btn-primary">Submit</button>

<!-- Avoid: Presentational -->
<button class="red-button big-padding">Submit</button>
```

---

### 4. Responsive Design Approach

**Mobile-First by Default**:
The design system uses mobile-first responsive utilities. Grids automatically adapt:

```html
<!-- Automatically responsive -->
<div class="grid-auto">
    <!-- Desktop: 3 columns | Mobile: 1 column -->
    <div class="card">1</div>
    <div class="card">2</div>
    <div class="card">3</div>
</div>
```

**Custom Breakpoints**:
```css
/* Use design system breakpoints */
@media (max-width: 768px) {
    .custom-layout {
        flex-direction: column;
    }
}
```

**Responsive Typography**:
Headings automatically scale down on mobile. No extra work needed!

---

### 5. Dark Mode Implementation

**Best Practice**: Always include dark mode support from the start

```html
<!-- Step 1: Add theme attribute -->
<html lang="pt-BR" data-theme="light">

<!-- Step 2: Use CSS variables (not hardcoded colors) -->
<style>
.my-component {
    background: var(--background-color);      /* Good: Uses variable */
    color: var(--text-color);                /* Good: Adapts to theme */
}

.my-other-component {
    background: #ffffff;                      /* Bad: Hardcoded */
    color: #000000;                          /* Bad: Won't adapt */
}
</style>

<!-- Step 3: Add toggle functionality -->
<script src="assets/js/dark-mode.js"></script>
```

---

### 6. Accessibility Checklist

- [ ] Use semantic HTML (`<button>` not `<div>` for buttons)
- [ ] Include proper `aria-label` on icon-only buttons
- [ ] Ensure color contrast ratio > 4.5:1 (WCAG AA)
- [ ] Add `:focus` states for keyboard navigation
- [ ] Test with screen readers
- [ ] Use `<label>` for all form inputs
- [ ] Provide text alternatives for images

**Example**:
```html
<!-- Good: Accessible button -->
<button class="btn btn-primary" aria-label="Submit form">
    <svg aria-hidden="true">...</svg>
    Submit
</button>

<!-- Good: Accessible form -->
<label for="email-input">Email Address</label>
<input id="email-input" type="email" class="input" required>
```

---

### 7. Performance Optimization

**CSS Loading**:
```html
<!-- Preload critical CSS -->
<link rel="preload" href="assets/css/stagetek-design-system.css" as="style">
<link rel="stylesheet" href="assets/css/stagetek-design-system.css">
```

**Minimize CSS Bloat**:
- Only import components you need
- Remove unused utility classes
- Use CSS minification for production

**Lazy Load Non-Critical Assets**:
```html
<!-- Load non-critical scripts after page load -->
<script defer src="assets/js/dark-mode.js"></script>
```

---

### 8. Component Composition Patterns

**Build Complex UIs from Simple Components**:

```html
<!-- Profile Card: Composition of Card + Grid + Typography -->
<div class="card">
    <div class="grid-2" style="align-items: center;">
        <div>
            <h3 class="heading-4">John Doe</h3>
            <p class="body-small text-gray">Senior Developer</p>
        </div>
        <div style="text-align: right;">
            <button class="btn btn-primary">View Profile</button>
        </div>
    </div>
</div>

<!-- Call-to-Action Section: Composition of Grid + Cards + Buttons -->
<section class="grid-3" style="margin: var(--space-16) 0;">
    <div class="card text-center">
        <h4 class="heading-4">Fast Setup</h4>
        <p class="body-base">Get started in 5 minutes</p>
        <button class="btn btn-outline">Learn More</button>
    </div>
    <div class="card text-center">
        <h4 class="heading-4">Easy to Use</h4>
        <p class="body-base">Intuitive component API</p>
        <button class="btn btn-outline">Documentation</button>
    </div>
    <div class="card text-center">
        <h4 class="heading-4">Production Ready</h4>
        <p class="body-base">Enterprise-grade quality</p>
        <button class="btn btn-primary">Get Started</button>
    </div>
</section>
```

---

## Integration Examples

### 1. Plain HTML/CSS/JS Project

**Structure**:
```
my-website/
├── css/
│   └── stagetek-design-system.css
├── js/
│   └── dark-mode.js
├── index.html
└── about.html
```

**index.html**:
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Website</title>
    <link rel="stylesheet" href="css/stagetek-design-system.css">
</head>
<body>
    <nav class="navbar">
        <div class="navbar-content">
            <span class="navbar-brand brand-text">My Site</span>
            <ul class="navbar-nav">
                <li><a href="index.html" class="active">Home</a></li>
                <li><a href="about.html">About</a></li>
            </ul>
        </div>
    </nav>

    <div class="container" style="margin-top: var(--space-8);">
        <h1 class="heading-1">Welcome</h1>
        <p class="body-large">This is my website built with STAGETEK Design System.</p>

        <div class="grid-3" style="margin-top: var(--space-8);">
            <div class="card">
                <h3 class="heading-4">Feature 1</h3>
                <p class="body-base">Description here.</p>
            </div>
            <div class="card">
                <h3 class="heading-4">Feature 2</h3>
                <p class="body-base">Description here.</p>
            </div>
            <div class="card">
                <h3 class="heading-4">Feature 3</h3>
                <p class="body-base">Description here.</p>
            </div>
        </div>
    </div>

    <script src="js/dark-mode.js"></script>
</body>
</html>
```

---

### 2. React Project (Conceptual)

**Installation**:
```bash
npm install @stagetek/design-system
```

**App.tsx**:
```tsx
import React from 'react';
import '@stagetek/design-system/dist/styles.css';

function App() {
  return (
    <div className="container">
      <h1 className="heading-1">React + STAGETEK</h1>

      <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
        <div className="card">
          <h3 className="heading-4">Card 1</h3>
          <p className="body-base">Content here</p>
          <button className="btn btn-primary">Action</button>
        </div>

        <div className="card">
          <h3 className="heading-4">Card 2</h3>
          <p className="body-base">Content here</p>
          <button className="btn btn-outline">Action</button>
        </div>

        <div className="card card-metric">
          <div style={{ fontSize: 'var(--font-size-4xl)', fontWeight: 'bold' }}>
            127
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-2)' }}>
            Total Users
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
```

**Custom Button Component** (React):
```tsx
import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'outline' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  onClick
}) => {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

---

### 3. Vue.js Project (Conceptual)

**Installation**:
```bash
npm install @stagetek/design-system
```

**App.vue**:
```vue
<template>
  <div class="container">
    <h1 class="heading-1">Vue + STAGETEK</h1>

    <div class="grid-3" style="margin-top: var(--space-8)">
      <div class="card">
        <h3 class="heading-4">Card 1</h3>
        <p class="body-base">Content here</p>
        <button class="btn btn-primary" @click="handleClick">Action</button>
      </div>

      <div class="card card-metric">
        <div :style="{ fontSize: 'var(--font-size-4xl)', fontWeight: 'bold' }">
          {{ userCount }}
        </div>
        <div :style="{ fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-2)' }">
          Total Users
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import '@stagetek/design-system/dist/styles.css';

const userCount = ref(127);

const handleClick = () => {
  console.log('Button clicked!');
};
</script>
```

---

### 4. Next.js/Static Site

**pages/_app.tsx**:
```tsx
import '@stagetek/design-system/dist/styles.css';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
```

**pages/index.tsx**:
```tsx
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Next.js + STAGETEK</title>
        <meta name="description" content="Built with STAGETEK Design System" />
      </Head>

      <main className="container" style={{ marginTop: 'var(--space-8)' }}>
        <h1 className="heading-1">Next.js + STAGETEK</h1>

        <div className="grid-auto" style={{ marginTop: 'var(--space-8)' }}>
          <div className="card">
            <h3 className="heading-4">Server-Side Rendered</h3>
            <p className="body-base">Fast initial page load</p>
          </div>

          <div className="card">
            <h3 className="heading-4">SEO Friendly</h3>
            <p className="body-base">Optimized for search engines</p>
          </div>

          <div className="card">
            <h3 className="heading-4">TypeScript Support</h3>
            <p className="body-base">Type-safe development</p>
          </div>
        </div>
      </main>
    </>
  );
}
```

---

## Advanced: Library Extraction

### Creating a Standalone CSS Library

If you want to package the design system for distribution:

**Step 1**: Extract CSS from showcase file
```bash
# Extract styles from dev-showcase-corporate.html
# Lines 7-1500 contain all CSS
```

**Step 2**: Create `stagetek-design-system.css`
```css
/* See separate file: stagetek-design-system.css */
```

**Step 3**: Minify for production
```bash
# Using online tools or CLI
npm install -g clean-css-cli
cleancss -o stagetek-design-system.min.css stagetek-design-system.css
```

**Step 4**: Create package structure
```
@stagetek/design-system/
├── dist/
│   ├── stagetek-design-system.css
│   ├── stagetek-design-system.min.css
│   └── stagetek-design-system.css.map
├── src/
│   └── tokens.css
├── package.json
└── README.md
```

**package.json**:
```json
{
  "name": "@stagetek/design-system",
  "version": "2.0.0",
  "main": "dist/stagetek-design-system.css",
  "style": "dist/stagetek-design-system.css",
  "files": ["dist", "src"],
  "keywords": ["css", "design-system", "stagetek"]
}
```

---

## Best Practices Checklist

### Before You Start
- [ ] Decide on implementation method (A/B/C/D)
- [ ] Set up file structure
- [ ] Include dark mode support
- [ ] Test in multiple browsers

### During Development
- [ ] Use CSS variables (not hardcoded colors)
- [ ] Follow mobile-first responsive approach
- [ ] Use semantic HTML elements
- [ ] Add proper `aria-` attributes
- [ ] Test keyboard navigation
- [ ] Validate color contrast ratios

### Before Launch
- [ ] Minify CSS for production
- [ ] Optimize images and assets
- [ ] Test on real devices (mobile/tablet/desktop)
- [ ] Run accessibility audit (Lighthouse/axe)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Performance audit (PageSpeed Insights)

### Post-Launch Maintenance
- [ ] Monitor design system updates
- [ ] Document custom components
- [ ] Share learnings with team
- [ ] Refactor duplicated code

---

## Troubleshooting

### Issue: Styles Not Loading
**Solution**: Check file path in `<link>` tag
```html
<!-- Make sure path is correct -->
<link rel="stylesheet" href="css/stagetek-design-system.css">
```

### Issue: Dark Mode Not Working
**Solution**: Ensure `data-theme` attribute exists
```html
<html data-theme="light">
```

### Issue: Components Look Different
**Solution**: Make sure no conflicting CSS is loaded
```html
<!-- Load design system FIRST -->
<link rel="stylesheet" href="stagetek-design-system.css">
<!-- Then your custom CSS -->
<link rel="stylesheet" href="custom.css">
```

### Issue: Grid Not Responsive
**Solution**: Ensure viewport meta tag is present
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

---

## Support & Resources

- **Documentation**: See component reference above
- **Examples**: Check `dev-showcase-corporate.html`
- **Starter Template**: `starter-template.html` (provided)
- **CSS Library**: `stagetek-design-system.css` (provided)

---

## Next Steps

1. Choose your implementation method from [Setup Options](#setup-options)
2. Follow the [Quick Start](#quick-start-5-minutes) guide
3. Reference [Component Reference](#component-reference) while building
4. Apply [Best Practices](#best-practices) throughout
5. Deploy and iterate!

**Need help?** Review the troubleshooting section or examine the showcase file for working examples.

---

**Version**: 2.0.0
**Last Updated**: 2025-09-29
**Maintained By**: STAGETEK Engineering Team