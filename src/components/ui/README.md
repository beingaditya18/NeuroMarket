# NeuroMarket Design System

A comprehensive, accessible, and performant component library built for the NeuroMarket AI marketplace platform.

## 🎯 Overview

The NeuroMarket Design System provides a complete set of reusable UI components optimized for:
- **Performance**: Lightweight components with lazy loading and tree shaking
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation and screen reader support
- **Developer Experience**: TypeScript-first with comprehensive Storybook documentation
- **Responsive Design**: Mobile-first approach with flexible layout components
- **Consistency**: Unified design language across the entire platform

## 🚀 Quick Start

### Installation

```bash
# The components are already included in the project
# Import what you need from the UI components
import { Button, Card, Modal } from '@/components/ui';
```

### Basic Usage

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from '@/components/ui';

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Model Card</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="primary">Use Model</Button>
      </CardContent>
    </Card>
  );
}
```

## 📚 Components

### Core Components

| Component | Description | Key Features |
|-----------|-------------|--------------|
| **Button** | Primary interaction element | 5 variants, 3 sizes, loading states |
| **Card** | Content container | Flexible sections, responsive |
| **Modal** | Dialog overlay | 4 sizes, keyboard navigation, backdrop |
| **Input** | Form input field | Labels, validation, helper text |
| **Badge** | Status indicator | 6 variants, icon support |

### Layout Components

| Component | Description | Key Features |
|-----------|-------------|--------------|
| **Container** | Content wrapper | 5 size variants, responsive padding |
| **Grid** | CSS Grid layout | Auto-responsive, flexible gaps |
| **Flex** | Flexbox layout | Direction, alignment, gap controls |

### Feedback Components

| Component | Description | Key Features |
|-----------|-------------|--------------|
| **LoadingSpinner** | Loading indicator | 3 sizes, color variants |
| **LoadingState** | Loading wrapper | Custom fallbacks, conditional rendering |
| **Progress** | Progress indicator | 4 variants, labels, custom max values |
| **Skeleton** | Loading placeholder | Text, circular, rectangular variants |
| **ErrorBoundary** | Error handling | Custom fallbacks, error logging |

### Interactive Components

| Component | Description | Key Features |
|-----------|-------------|--------------|
| **Switch** | Toggle control | 3 sizes, labels, descriptions |
| **Tooltip** | Contextual help | 4 positions, rich content, delays |

## 🎨 Design Tokens

### Colors

```css
/* Primary Colors */
--primary: #3b82f6;
--secondary: #64748b;
--accent: #d946ef;

/* Semantic Colors */
--success: #22c55e;
--warning: #f59e0b;
--error: #ef4444;

/* Neutral Colors */
--background: #ffffff;
--foreground: #171717;
--muted: #f8fafc;
--border: #e2e8f0;
```

### Typography

```css
/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */

/* Font Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Spacing

```css
/* Spacing Scale */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
```

## 🔧 Component API

### Button

```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}
```

### Card

```tsx
interface CardProps {
  children: React.ReactNode;
}

// Compound components
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Modal

```tsx
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}
```

### Grid & Flex

```tsx
interface GridProps {
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

interface FlexProps {
  direction?: 'row' | 'col';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  gap?: 'sm' | 'md' | 'lg';
  wrap?: boolean;
  children: React.ReactNode;
}
```

## ♿ Accessibility

All components follow WCAG 2.1 AA guidelines:

- **Keyboard Navigation**: Full keyboard support with proper focus management
- **Screen Readers**: Semantic HTML with ARIA labels and roles
- **Color Contrast**: Minimum 4.5:1 contrast ratio for text
- **Focus Indicators**: Visible focus rings for all interactive elements
- **Motion**: Respects `prefers-reduced-motion` for animations

### Keyboard Shortcuts

| Component | Key | Action |
|-----------|-----|--------|
| Modal | `Escape` | Close modal |
| Button | `Space`, `Enter` | Activate button |
| Switch | `Space` | Toggle switch |
| Tooltip | `Escape` | Hide tooltip |

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile First Approach */
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
```

### Grid Behavior

- **1 column**: Default on mobile
- **2 columns**: `md:grid-cols-2` on tablets
- **3+ columns**: `lg:grid-cols-3` on desktop

## 🎭 Storybook Documentation

View the complete component documentation and interactive examples:

```bash
npm run storybook
```

### Story Categories

- **UI Components**: Individual component documentation
- **Design System**: Complete system overview
- **Patterns**: Common usage patterns and layouts
- **Examples**: Real-world implementation examples

## 🚀 Performance

### Bundle Size Optimization

- **Tree Shaking**: Import only what you need
- **Code Splitting**: Components load on demand
- **Minimal Dependencies**: Lightweight with few external deps

### Runtime Performance

- **Lazy Loading**: Components render when needed
- **Memoization**: Optimized re-renders with React.memo
- **Hardware Acceleration**: CSS transforms for smooth animations

## 🔄 Dark Mode

The design system includes full dark mode support:

```css
/* Automatic dark mode based on system preference */
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
    /* ... other dark mode variables */
  }
}
```

## 🧪 Testing

Components are thoroughly tested with:

- **Unit Tests**: Vitest + React Testing Library
- **Visual Tests**: Storybook visual regression testing
- **Accessibility Tests**: Automated a11y testing with Storybook addon
- **Property-Based Tests**: Fast-check for edge case validation

## 📦 Export Structure

```tsx
// Individual imports (recommended for tree shaking)
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

// Barrel imports (convenient for multiple components)
import { Button, Card, Modal } from '@/components/ui';
```

## 🤝 Contributing

### Adding New Components

1. Create component file: `src/components/ui/NewComponent.tsx`
2. Add TypeScript interfaces and proper props
3. Include accessibility features (ARIA, keyboard support)
4. Create comprehensive Storybook stories
5. Add to barrel export in `index.ts`
6. Write tests for component behavior

### Design Principles

- **Consistency**: Follow established patterns and naming conventions
- **Flexibility**: Components should be composable and customizable
- **Performance**: Optimize for bundle size and runtime performance
- **Accessibility**: Always include proper a11y features
- **Documentation**: Comprehensive Storybook stories with examples

## 📄 License

This design system is part of the NeuroMarket project and follows the same licensing terms.

---

**Built with ❤️ for the NeuroMarket AI Marketplace**