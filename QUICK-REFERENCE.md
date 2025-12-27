# STAGETEK Design System - Quick Reference

## 1-Minute Setup

```html
<!DOCTYPE html>
<html lang="pt-BR" data-theme="light">
<head>
    <link rel="stylesheet" href="stagetek-design-system.css">
</head>
<body>
    <div class="container">
        <h1 class="heading-1">Hello STAGETEK</h1>
        <button class="btn btn-primary">Get Started</button>
    </div>
    <script src="dark-mode.js"></script>
</body>
</html>
```

---

## Colors

```css
/* Primary Brand Colors */
--stagetek-red-primary: #e90101
--stagetek-red-medium: #862128
--stagetek-red-dark: #63141a
--stagetek-white: #fbfafb
--stagetek-black: #000000
--stagetek-gray: #727272
```

**Usage**:
```html
<p class="text-red-primary">Primary text</p>
<div class="bg-red-dark">Dark background</div>
```

---

## Typography

### Headings
```html
<h1 class="heading-1">Main Title (60px)</h1>
<h2 class="heading-2">Section (48px)</h2>
<h3 class="heading-3">Subsection (36px)</h3>
<h4 class="heading-4">Small (24px)</h4>
```

### Body Text
```html
<p class="body-large">Large (18px)</p>
<p class="body-base">Regular (16px)</p>
<p class="body-small">Small (14px)</p>
<p class="caption">Caption (12px)</p>
```

---

## Buttons

```html
<!-- Primary Action -->
<button class="btn btn-primary">Submit</button>

<!-- Secondary Action -->
<button class="btn btn-outline">Cancel</button>

<!-- Tertiary Action -->
<button class="btn btn-secondary">More Info</button>

<!-- Disabled -->
<button class="btn btn-primary" disabled>Loading...</button>
```

---

## Form Inputs

```html
<!-- Text Input -->
<input type="text" class="input" placeholder="Enter text">

<!-- Textarea -->
<textarea class="input" rows="4"></textarea>

<!-- With Label -->
<label class="form-label">Email</label>
<input type="email" class="input">

<!-- Success State -->
<input class="input input-success" value="Valid">

<!-- Error State -->
<input class="input input-error" value="Invalid">
```

---

## Cards

```html
<!-- Basic Card -->
<div class="card">
    <h3 class="heading-4">Card Title</h3>
    <p class="body-base">Card content</p>
</div>

<!-- Metric Card (Colored) -->
<div class="card card-metric">
    <div style="font-size: 48px; font-weight: bold;">127</div>
    <div>Total Users</div>
</div>
```

---

## Layout Grids

```html
<!-- Auto-Responsive (recommended) -->
<div class="grid-auto">
    <div class="card">Item 1</div>
    <div class="card">Item 2</div>
    <div class="card">Item 3</div>
</div>

<!-- 2 Columns -->
<div class="grid-2">...</div>

<!-- 3 Columns -->
<div class="grid-3">...</div>

<!-- 4 Columns -->
<div class="grid-4">...</div>
```

---

## Navigation

```html
<nav class="navbar">
    <div class="navbar-content">
        <a href="#" class="navbar-brand">STAGETEK</a>
        <ul class="navbar-nav">
            <li><a href="#" class="active">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </div>
</nav>
```

---

## Data Table

```html
<div class="table-container">
    <table class="data-table">
        <thead>
            <tr>
                <th>Name</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>John</td>
                <td><span class="badge badge-success">Active</span></td>
            </tr>
        </tbody>
    </table>
</div>
```

---

## Spacing

```html
<!-- Margin -->
<div class="mt-8">Margin top 32px</div>
<div class="mb-8">Margin bottom 32px</div>

<!-- Padding -->
<div class="p-8">Padding 32px</div>
<div class="py-16">Padding Y 64px</div>
```

**Available**: `4` (16px), `8` (32px), `12` (48px), `16` (64px)

---

## Utility Classes

```html
<!-- Text Alignment -->
<div class="text-center">Centered</div>
<div class="text-right">Right</div>

<!-- Hover Effects -->
<div class="card hover-lift">Lifts on hover</div>
<button class="btn hover-glow">Glows on hover</button>
```

---

## Dark Mode

### HTML Setup
```html
<button id="dark-mode-toggle" class="btn btn-outline">
    Toggle Dark Mode
</button>
<script src="dark-mode.js"></script>
```

### JavaScript API
```javascript
// Toggle theme
STAGETEKDarkMode.toggle();

// Set specific theme
STAGETEKDarkMode.setTheme('dark');

// Get current theme
const theme = STAGETEKDarkMode.getTheme();

// Listen for changes
window.addEventListener('themechange', (e) => {
    console.log('New theme:', e.detail.theme);
});
```

---

## Responsive Breakpoints

```css
/* Mobile: < 480px */
/* Tablet: 481px - 768px */
/* Desktop: > 768px */

/* Grids automatically collapse on mobile */
/* Headings automatically scale down */
```

---

## CSS Variables Reference

### Spacing
```css
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-6: 24px
--space-8: 32px
--space-12: 48px
--space-16: 64px
```

### Border Radius
```css
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--radius-full: 9999px
```

### Shadows
```css
--shadow-sm: subtle shadow
--shadow-base: default shadow
--shadow-lg: large shadow
--shadow-xl: extra large shadow
```

---

## Common Patterns

### Hero Section
```html
<section class="container py-16 text-center">
    <h1 class="heading-1">Welcome</h1>
    <p class="body-large">Subtitle text</p>
    <button class="btn btn-primary">Get Started</button>
</section>
```

### Feature Grid
```html
<div class="grid-3">
    <div class="card text-center">
        <h3 class="heading-4">Feature 1</h3>
        <p class="body-base">Description</p>
    </div>
    <!-- Repeat... -->
</div>
```

### Contact Form
```html
<form class="card">
    <div class="form-group">
        <label class="form-label">Name</label>
        <input type="text" class="input">
    </div>
    <button class="btn btn-primary">Submit</button>
</form>
```

---

## Performance Tips

1. **Link CSS in `<head>`**:
```html
<link rel="stylesheet" href="stagetek-design-system.css">
```

2. **Defer JavaScript**:
```html
<script defer src="dark-mode.js"></script>
```

3. **Use CSS variables** (not hardcoded colors):
```css
/* Good */
background: var(--stagetek-red-primary);

/* Bad */
background: #e90101;
```

4. **Minimize custom CSS** - Use utility classes when possible

---

## Troubleshooting

### Styles not loading?
Check file path in `<link>` tag

### Dark mode not working?
Ensure `data-theme="light"` on `<html>` tag

### Grid not responsive?
Add viewport meta tag:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Components look different?
Load design system CSS FIRST, then custom CSS

---

## Files Included

- `stagetek-design-system.css` - Complete CSS library (40kb)
- `dark-mode.js` - Dark mode utility (3kb)
- `starter-template.html` - Ready-to-use template
- `IMPLEMENTATION-GUIDE.md` - Full documentation
- `QUICK-REFERENCE.md` - This file

---

## Support

- **Examples**: See `starter-template.html`
- **Full Docs**: See `IMPLEMENTATION-GUIDE.md`
- **Showcase**: See `dev-showcase-corporate.html`

---

**Version**: 2.0.0 | **License**: MIT | **Maintained By**: STAGETEK