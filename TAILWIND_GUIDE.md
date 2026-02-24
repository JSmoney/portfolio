# Tailwind CSS Guide for My Portfolio 2025

## Overview

This project uses **Tailwind CSS v4** with the Vite plugin (`@tailwindcss/vite`). Tailwind v4 uses a CSS-first configuration approach, making it easier to customize and extend.

## Installation Status

✅ **Tailwind CSS v4.1.16** is installed and configured
- Package: `tailwindcss@^4.1.16`
- Vite Plugin: `@tailwindcss/vite@^4.1.16`
- Configuration: `vite.config.js` includes `tailwindcss()` plugin
- CSS Import: `@import "tailwindcss";` in `src/index.css`

## Quick Start

### Using Tailwind Classes

Instead of inline styles, use Tailwind utility classes:

```jsx
// ❌ Before (inline styles)
<div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

// ✅ After (Tailwind classes)
<div className="flex flex-col gap-4">
```

### Common Patterns for This Project

#### Layout & Spacing

```jsx
// Container with padding
<div className="p-4 md:p-6 lg:p-8">

// Flexbox layouts
<div className="flex flex-col md:flex-row gap-4">

// Centered content
<div className="flex items-center justify-center min-h-screen">

// Full width
<div className="w-full max-w-4xl mx-auto">
```

#### Typography

```jsx
// Headings (using custom fonts from CSS variables)
<h1 className="text-2xl md:text-4xl lg:text-6xl font-header">
  Title
</h1>

// Body text
<p className="text-sm md:text-base font-body">

// Text alignment
<p className="text-center md:text-left">
```

#### Colors (Project-Specific)

This project uses a CRT/retro color palette. You can reference CSS variables or use Tailwind's color system:

```jsx
// Using CSS variables (existing approach)
<div style={{ backgroundColor: 'var(--crt-primary)' }}>

// Using Tailwind with custom colors (recommended)
// First, define in CSS, then use:
<div className="bg-crt-primary text-crt-text">
```

#### Responsive Design

Tailwind uses mobile-first breakpoints:

```jsx
// Mobile: base styles
// Tablet: md: (768px+)
// Desktop: lg: (1024px+)
// XL: xl: (1280px+)

<div className="
  text-sm          // Mobile
  md:text-base     // Tablet+
  lg:text-lg       // Desktop+
">
```

## Project-Specific Customizations

### Custom Colors

The project uses these CSS variables (defined in `index.css`):

- `--crt-bg`: `#f9f7f2` (Off white background)
- `--crt-text`: `#0a0f1f` (CRT Blue for text)
- `--crt-highlight`: `#03d3c5` (Neon Cyan)
- `--crt-primary`: `#2962ff` (Electric Blue)
- `--crt-danger`: `#ff2ea5` (Neon Magenta)
- `--crt-pixel`: `#ffd300` (Pixel Yellow)

### Custom Fonts

Font families are defined as CSS variables:

- `--font-header`: "Press Start 2P" (for headings)
- `--font-body`: "VT323" (for body text)
- `--font-accent`: "Orbitron" (for accents)

To use in Tailwind, you can either:
1. Use inline styles: `style={{ fontFamily: 'var(--font-header)' }}`
2. Create custom Tailwind classes in CSS
3. Use Tailwind's font configuration (requires setup)

## Migration Strategy

### Step 1: Replace Inline Styles with Tailwind

**Common conversions:**

| Inline Style | Tailwind Class |
|-------------|----------------|
| `display: 'flex'` | `flex` |
| `flexDirection: 'column'` | `flex-col` |
| `alignItems: 'center'` | `items-center` |
| `justifyContent: 'center'` | `justify-center` |
| `gap: '1rem'` | `gap-4` |
| `padding: '1rem'` | `p-4` |
| `margin: '0.5rem'` | `m-2` |
| `width: '100%'` | `w-full` |
| `maxWidth: '800px'` | `max-w-3xl` |
| `minHeight: '100vh'` | `min-h-screen` |
| `fontSize: '2rem'` | `text-2xl` |
| `textAlign: 'center'` | `text-center` |

### Step 2: Responsive Design

Convert media queries to Tailwind responsive prefixes:

```jsx
// ❌ Before (inline styles with media queries)
<div style={{
  padding: '1rem',
  ...(window.innerWidth >= 768 && { padding: '2rem' })
}}>

// ✅ After (Tailwind responsive)
<div className="p-4 md:p-8">
```

### Step 3: Component Styling

For reusable components, combine Tailwind with existing CSS classes:

```jsx
// Button component example
<button className="btn-8bit px-4 py-2 hover:bg-opacity-90">
  Click me
</button>
```

## Common Utility Classes Reference

### Layout

- `container` - Responsive container with max-width
- `flex` / `inline-flex` - Flexbox display
- `grid` - CSS Grid display
- `hidden` / `block` / `inline-block` - Display types

### Flexbox

- `flex-row` / `flex-col` - Direction
- `flex-wrap` / `flex-nowrap` - Wrapping
- `items-start` / `items-center` / `items-end` - Align items
- `justify-start` / `justify-center` / `justify-between` - Justify content
- `gap-{size}` - Gap between items (gap-1, gap-2, gap-4, etc.)

### Spacing

- `p-{size}` - Padding (p-1, p-2, p-4, p-8, etc.)
- `px-{size}` - Horizontal padding
- `py-{size}` - Vertical padding
- `m-{size}` - Margin
- `mx-auto` - Horizontal auto margin (centering)

### Sizing

- `w-full` / `w-auto` / `w-{size}` - Width
- `h-full` / `h-screen` / `h-{size}` - Height
- `max-w-{size}` - Max width (max-w-sm, max-w-md, max-w-lg, max-w-xl, etc.)
- `min-h-screen` - Minimum height viewport

### Typography

- `text-{size}` - Font size (text-xs, text-sm, text-base, text-lg, text-xl, etc.)
- `font-{weight}` - Font weight (font-normal, font-bold, etc.)
- `text-center` / `text-left` / `text-right` - Text alignment
- `uppercase` / `lowercase` / `capitalize` - Text transform

### Colors

- `bg-{color}` - Background color
- `text-{color}` - Text color
- `border-{color}` - Border color
- `hover:bg-{color}` - Hover state

### Borders & Effects

- `rounded` / `rounded-lg` / `rounded-full` - Border radius
- `border` / `border-2` / `border-4` - Border width
- `shadow` / `shadow-lg` / `shadow-xl` - Box shadow

### Responsive Breakpoints

- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up
- `2xl:` - 1536px and up

## Best Practices

### 1. Mobile-First Approach

Always start with mobile styles, then add responsive modifiers:

```jsx
<div className="text-sm md:text-base lg:text-lg">
```

### 2. Combine with Existing CSS

You can mix Tailwind with existing CSS classes:

```jsx
<div className="nes-container flex flex-col gap-4">
```

### 3. Use Conditional Classes

For dynamic styling, use template literals:

```jsx
<div className={`flex ${isColumn ? 'flex-col' : 'flex-row'} gap-4`}>
```

### 4. Extract Repeated Patterns

If you find yourself repeating the same Tailwind classes, consider:

1. Creating a component
2. Adding a custom CSS class
3. Using Tailwind's `@apply` directive (in CSS)

### 5. Keep Custom Styles for Complex Cases

For complex animations, pixel-perfect designs, or NES.css integration, keep using custom CSS:

```jsx
<div className="btn-8bit flex items-center gap-2">
  {/* Custom .btn-8bit class + Tailwind utilities */}
</div>
```

## Example: Migrating Home.jsx

### Before (Inline Styles)

```jsx
<div style={{
  width: "100%",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "1rem",
}}>
```

### After (Tailwind)

```jsx
<div className="w-full min-h-screen flex flex-col items-center justify-center p-4">
```

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs/v4-beta)
- [Tailwind CSS Cheat Sheet](https://tailwindcomponents.com/cheatsheet/)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - VS Code extension for autocomplete

## Next Steps

1. ✅ Tailwind is installed and configured
2. 📝 Start migrating components from inline styles to Tailwind classes
3. 🎨 Define custom Tailwind colors based on CSS variables (optional)
4. 🔧 Set up custom font families in Tailwind config (optional)
5. 📱 Test responsive behavior across breakpoints

---

**Note:** This project maintains compatibility with NES.css and custom CSS. Tailwind should be used alongside these, not as a replacement for complex retro styling that requires pixel-perfect control.


