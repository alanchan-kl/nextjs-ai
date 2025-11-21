# Project Structure Guidelines

This document outlines the recommended structure for the `my-app` project. The organization is designed to promote scalability, maintainability, and clarity.


## Root Directory

- **public/**: Contains static files such as `index.html` that are served directly.
- **src/**: Main source code directory.
  - **assets/**: Static assets like images, fonts, and icons.
  - **components/**: Reusable UI components, each in its own folder with implementation, styles, and tests.
    - Example: `Button/` contains `Button.tsx`, `Button.module.css`, and `Button.test.tsx`.
  - **contexts/**: React context providers and related logic.
  - **hooks/**: Custom React hooks.
  - **pages/**: Top-level page components for routing.
  - **types/**: TypeScript type definitions and interfaces.
  - **utils/**: Utility functions and helpers.
  - **App.tsx**: Root application component.
  - **index.tsx**: Entry point for React rendering.
  - **react-app-env.d.ts**: TypeScript environment definitions.
- **doc/**: Project documentation, guides, and additional reference materials.
- **.github/instructions/**: Project-specific guidelines and instructions.
- **.eslintrc.js**: ESLint configuration for code linting.
- **.prettierrc**: Prettier configuration for code formatting.
- **jest.config.js**: Jest configuration for testing.
- **package.json**: Project metadata and dependencies.
- **tsconfig.json**: TypeScript compiler configuration.
- **README.md**: Project overview and documentation.

## Best Practices

- Group related files (component, styles, tests) together in the same folder.
- Keep shared logic (hooks, contexts, utils) in their respective directories.
- Use clear and descriptive names for files and folders.
- Maintain separation of concerns between UI, logic, and types.

Refer to this structure as a guideline for organizing new files and features.
my-app/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Button/
│   │       ├── Button.tsx
│   │       ├── Button.module.css
│   │       └── Button.test.tsx
│   ├── contexts/
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.tsx
│   └── react-app-env.d.ts
├── doc/
│   └── (documentation files)
├── .github/
│   └── instructions/
├── .eslintrc.js
├── .prettierrc
├── jest.config.js
├── package.json
├── tsconfig.json
└── README.md