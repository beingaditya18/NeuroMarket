# Contributing to NeuroMarket

Thank you for your interest in contributing to NeuroMarket! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- Git
- Basic knowledge of Next.js, React, and TypeScript

### Development Setup

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/neuromarket.git
   cd neuromarket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   npm run setup:env
   # Edit .env.local with your configuration
   ```

4. **Initialize database**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 📋 Development Guidelines

### Code Style

We use automated tools to maintain consistent code style:

- **ESLint** for JavaScript/TypeScript linting
- **Prettier** for code formatting
- **TypeScript** for type safety

Run before committing:
```bash
npm run validate
```

### Commit Messages

Follow conventional commit format:
```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(marketplace): add model filtering by category
fix(auth): resolve wallet connection timeout issue
docs(readme): update deployment instructions
```

### Branch Naming

Use descriptive branch names:
```
feature/model-upload-validation
fix/wallet-connection-timeout
docs/api-documentation-update
refactor/database-service-cleanup
```

## 🧪 Testing Requirements

### Test Coverage

All new features must include tests:

- **Unit tests** for individual functions/components
- **Integration tests** for API endpoints
- **Property-based tests** for critical business logic
- **E2E tests** for user workflows

### Running Tests

```bash
# All tests
npm run validate

# Unit tests only
npm run test

# Property-based tests
npm run test src/test/properties/

# E2E tests
npm run test:e2e

# With coverage
npm run test:coverage
```

### Writing Tests

#### Unit Tests
```typescript
// src/components/__tests__/ModelCard.test.tsx
import { render, screen } from '@testing-library/react';
import { ModelCard } from '../ModelCard';

describe('ModelCard', () => {
  it('displays model information correctly', () => {
    const mockModel = {
      id: 'test-model',
      name: 'Test Model',
      price: 0.001,
      // ... other properties
    };
    
    render(<ModelCard model={mockModel} />);
    
    expect(screen.getByText('Test Model')).toBeInTheDocument();
    expect(screen.getByText('0.001 ETH')).toBeInTheDocument();
  });
});
```

#### Property-Based Tests
```typescript
// src/test/properties/model-validation.test.ts
import fc from 'fast-check';
import { validateModelUpload } from '@/lib/validation';

describe('Model Upload Validation Properties', () => {
  it('Property: Valid models pass validation', () => {
    fc.assert(fc.property(
      fc.record({
        name: fc.string({ minLength: 1, maxLength: 100 }),
        size: fc.integer({ min: 1, max: 50 * 1024 * 1024 }),
        format: fc.constantFrom('ONNX', 'PyTorch', 'TensorFlow')
      }),
      (model) => {
        const result = validateModelUpload(model);
        expect(result.valid).toBe(true);
      }
    ), { numRuns: 100 });
  });
});
```

## 🏗 Architecture Guidelines

### File Organization

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Route groups
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── ui/               # Basic UI components
│   └── features/         # Feature-specific components
├── lib/                  # Utilities and services
│   ├── services/         # External service integrations
│   ├── auth/            # Authentication logic
│   └── utils/           # Helper functions
├── test/                # Test files
│   ├── properties/      # Property-based tests
│   ├── services/        # Service tests
│   └── __mocks__/       # Test mocks
└── types/               # TypeScript definitions
```

### Component Guidelines

#### Component Structure
```typescript
// src/components/features/ModelCard.tsx
import { FC } from 'react';
import { AIModel } from '@/types';

interface ModelCardProps {
  model: AIModel;
  onUse?: (modelId: string) => void;
  className?: string;
}

export const ModelCard: FC<ModelCardProps> = ({ 
  model, 
  onUse, 
  className 
}) => {
  // Component implementation
};

// Export for testing
export type { ModelCardProps };
```

#### Styling Guidelines
- Use Tailwind CSS for styling
- Create reusable component variants
- Follow responsive design principles
- Maintain accessibility standards

### API Route Guidelines

#### Route Structure
```typescript
// src/app/api/models/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const GetModelsSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  category: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const params = GetModelsSchema.parse(Object.fromEntries(searchParams));
    
    // Implementation
    
    return NextResponse.json({ success: true, data: models });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400 }
    );
  }
}
```

#### Error Handling
- Use consistent error response format
- Implement proper HTTP status codes
- Log errors for debugging
- Don't expose sensitive information

### Database Guidelines

#### Data Access Patterns
```typescript
// src/lib/services/database.ts
export class DatabaseService {
  async getModel(id: string): Promise<AIModel | null> {
    try {
      const model = await kv.get(`model:${id}`);
      return model ? AIModelSchema.parse(model) : null;
    } catch (error) {
      console.error('Failed to get model:', error);
      throw new DatabaseError('Failed to retrieve model');
    }
  }
}
```

#### Schema Validation
- Use Zod for runtime validation
- Define clear TypeScript interfaces
- Validate all external data
- Handle validation errors gracefully

## 🔄 Pull Request Process

### Before Submitting

1. **Run all checks**
   ```bash
   npm run validate
   ```

2. **Update documentation** if needed

3. **Add tests** for new functionality

4. **Check bundle size** impact
   ```bash
   npm run analyze
   ```

### PR Template

When creating a PR, include:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Property tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests pass locally
- [ ] No new warnings/errors
```

### Review Process

1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Testing** in preview environment
4. **Performance check** with Lighthouse
5. **Approval** and merge

## 🐛 Bug Reports

### Before Reporting

1. **Search existing issues**
2. **Check documentation**
3. **Try latest version**
4. **Reproduce in clean environment**

### Bug Report Template

```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., macOS, Windows, Linux]
- Browser: [e.g., Chrome, Firefox, Safari]
- Node.js version: [e.g., 20.0.0]
- App version: [e.g., 1.0.0]

## Additional Context
Screenshots, logs, etc.
```

## 💡 Feature Requests

### Feature Request Template

```markdown
## Feature Description
Clear description of the feature

## Problem Statement
What problem does this solve?

## Proposed Solution
How should this work?

## Alternatives Considered
Other solutions you've considered

## Additional Context
Mockups, examples, etc.
```

## 📚 Documentation

### Documentation Standards

- **Clear and concise** writing
- **Code examples** for APIs
- **Screenshots** for UI features
- **Up-to-date** information
- **Accessible** formatting

### Documentation Types

- **README.md**: Project overview and setup
- **API docs**: Endpoint documentation
- **Component docs**: Component usage
- **Deployment docs**: Deployment guides
- **Contributing docs**: This document

## 🏆 Recognition

Contributors are recognized in:

- **README.md** contributors section
- **Release notes** for significant contributions
- **GitHub contributors** page
- **Community highlights**

## 📞 Getting Help

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Discord**: Real-time chat and community
- **Email**: Direct contact for sensitive issues

### Maintainer Response Times

- **Critical bugs**: 24 hours
- **Regular issues**: 3-5 days
- **Feature requests**: 1-2 weeks
- **Documentation**: 1 week

## 📄 License

By contributing to NeuroMarket, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to NeuroMarket! 🚀