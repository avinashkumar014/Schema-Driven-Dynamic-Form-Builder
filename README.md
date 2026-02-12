# Schema-Driven Dynamic Form Builder

A production-ready, accessible, schema-driven dynamic form builder built with React 18, TypeScript (strict mode), and Tailwind CSS v4.

## Features

✅ **Schema-Driven Architecture**
- Deterministic JSON schema format
- Support for 7 field types: text, email, number, select, checkbox, textarea, group, array
- Nested field groups with expand/collapse
- Repeatable array fields with min/max constraints

✅ **Advanced Functionality**
- Conditional field rendering based on other field values
- Sync and async validation pipelines
- Async option loading for select fields
- Autosave with localStorage and resume capability
- Form state management with Context + useReducer

✅ **Accessibility First**
- Full keyboard navigation support
- Proper ARIA attributes throughout
- Screen reader compatible
- Focus management
- Error announcements

✅ **Developer Experience**
- TypeScript strict mode enabled
- Comprehensive Storybook documentation
- Unit tests with Vitest and React Testing Library
- ESLint + Prettier configured
- Zero external form/UI libraries

## Tech Stack

- **React** 18.2
- **TypeScript** (strict: noImplicitAny, strictNullChecks, noUncheckedIndexedAccess)
- **Vite** 6
- **Tailwind CSS** v4 with @tailwindcss/vite
- **Storybook** 8.6
- **Vitest** + React Testing Library
- **axe-core** for accessibility testing

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Development server
npm run dev

# Storybook
npm run storybook

# Tests
npm run test

# Build
npm run build

# Lint & Format
npm run lint
npm run format
\`\`\`

## Project Structure

\`\`\`
src/
├── core/
│   ├── types.ts           # Schema and state types
│   ├── reducer.ts         # Form state reducer
│   ├── validator.ts       # Validation engine
│   ├── FormContext.tsx    # Context provider
│   └── index.ts
├── components/
│   ├── atoms/             # TextInput, Select, Checkbox, TextArea
│   ├── organisms/         # DynamicField, FieldGroup, ArrayField
│   └── templates/         # FormBuilder
└── test/
    └── setup.ts
\`\`\`

## Usage Example

\`\`\`typescript
import { FormBuilder } from './components/templates/FormBuilder';
import type { FormSchema } from './core/types';

const schema: FormSchema = {
  id: 'contact-form',
  title: 'Contact Us',
  fields: [
    {
      id: 'name',
      type: 'text',
      label: 'Full Name',
      required: true,
      validations: [
        { type: 'required', message: 'Name is required' },
        { type: 'minLength', value: 2, message: 'Min 2 characters' },
      ],
    },
    {
      id: 'email',
      type: 'email',
      label: 'Email',
      required: true,
      validations: [
        { type: 'required', message: 'Email is required' },
        { type: 'pattern', value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, message: 'Invalid email' },
      ],
    },
  ],
};

function App() {
  return (
    <FormBuilder
      schema={schema}
      onSubmit={(data) => console.log('Submitted:', data)}
      enableAutosave={true}
      autosaveKey="contact-form-draft"
    />
  );
}
\`\`\`

## Documentation

- **Storybook**: Run \`npm run storybook\` to view all component stories and examples
- **Walkthrough**: See [walkthrough.md](file:///C:/Users/HP/.gemini/antigravity/brain/7c29fcbd-cd9b-426f-b28f-c49ea6e35e21/walkthrough.md) for detailed implementation overview

## License

MIT
