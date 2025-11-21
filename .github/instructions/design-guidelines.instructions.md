---
applyTo: '**'
---
# Project Context

This project is a modern web application built with React and TypeScript. It follows best practices for maintainability, scalability, and accessibility. The codebase is organized for clarity and ease of collaboration.

# Design Guidelines

1. **Component Structure**
  - Use functional components and React hooks.
  - Keep components small and focused; prefer composition over inheritance.
  - Place reusable components in the `components/` directory.

2. **Styling**
  - Use CSS Modules for component-level styles.
  - Follow a consistent naming convention (BEM or camelCase).
  - Prefer variables for colors, spacing, and typography.

3. **TypeScript**
  - Use strict typing; avoid `any` where possible.
  - Define and reuse types and interfaces.
  - Document complex types with comments.

4. **State Management**
  - Use React Context or Redux for global state.
  - Keep local state within components when possible.

5. **Accessibility**
  - Ensure all interactive elements are keyboard accessible.
  - Use semantic HTML and ARIA attributes as needed.

6. **Testing**
  - Write unit tests for all components and utilities.
  - Use React Testing Library and Jest.

7. **Code Quality**
  - Follow consistent code formatting (Prettier, ESLint).
  - Write clear, descriptive comments for complex logic.
  - Use meaningful variable and function names.

8. **Documentation**
  - Document public APIs and utility functions.
  - Update README and relevant docs with major changes.

# Review Process

- All code changes must be peer-reviewed.
- Ensure guidelines are followed before merging.
