# Testing Guide

## Overview

This guide covers the testing strategy for the SportConnect application, including unit tests, component tests, and end-to-end (E2E) visual tests.

## Test Structure

```
my-app/
├── src/
│   ├── utils/
│   │   ├── distance.test.ts          # Unit tests for distance utilities
│   │   └── location.test.ts          # Unit tests for location utilities
│   └── components/
│       └── features/
│           └── events/
│               ├── EventCard.test.tsx
│               ├── EmptyState.test.tsx
│               ├── RadiusSelector.test.tsx
│               ├── LocationPermissionPrompt.test.tsx
│               └── EventList.test.tsx
├── tests/
│   └── visual/
│       └── eventCard.visual.spec.ts  # Playwright visual tests
├── jest.config.js
├── jest.setup.js
└── playwright.config.ts
```

## Prerequisites

### Install Dependencies

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom @types/jest
npm install --save-dev @playwright/test
npx playwright install
```

## Running Tests

### Unit & Component Tests (Jest)

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### E2E & Visual Tests (Playwright)

```bash
# Run all Playwright tests
npm run test:e2e

# Run tests with UI mode (interactive)
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed
```

## Test Coverage

### Unit Tests

**`src/utils/distance.test.ts`**
- Tests Haversine formula accuracy
- Distance formatting
- Radius boundary checks
- Edge cases (identical coordinates, cross-equator, cross-meridian)

**`src/utils/location.test.ts`**
- Latitude validation (-90 to 90)
- Longitude validation (-180 to 180)
- Coordinate object validation
- Coordinate formatting with cardinal directions

### Component Tests

**`EventCard.test.tsx`**
- Rendering with event data
- Distance display (when provided)
- Participant count and availability status
- Cost display (free vs paid)
- Skill level badge
- Click handlers and keyboard interaction
- Accessibility attributes
- Styling classes

**`EmptyState.test.tsx`**
- Message and description rendering
- Optional action button
- Action button click handling
- Styling verification

**`RadiusSelector.test.tsx`**
- Rendering all options
- Selected value
- Change handler
- Accessibility (label association, keyboard navigation)
- Styling classes

**`LocationPermissionPrompt.test.tsx`**
- Title and description rendering
- Enable and skip buttons
- Geolocation API integration
- Permission grant/deny flows
- Loading states
- Button disabled states
- Styling verification

**`EventList.test.tsx`**
- Rendering events in grid
- Empty state
- Loading state (skeleton)
- Error state with retry
- Responsive grid layout
- Click handlers passed to cards

### Visual Tests (Playwright)

**`eventCard.visual.spec.ts`**
- Desktop (1280x800): Full design specification verification
  - Background color: rgb(255, 255, 255) [#FFFFFF]
  - Border: 1px solid rgb(229, 231, 235) [#E5E7EB]
  - Border radius: 12px
  - Padding: 24px
  - Title: 18px, weight 600, rgb(23, 23, 23)
  - Metadata: rgb(115, 115, 115) [#737373]
  - Transition: 200ms
  
- Mobile (375x667): Responsive design
  - Full width (accounting for padding)
  - Same styling as desktop
  
- Tablet (768x1024): Grid layout
  - 2 columns
  - Gap: 20px
  
- Desktop HD (1920x1080): Grid layout
  - 3 columns
  - Proper spacing

- Hover states
  - Border color change on hover
  
- Page title typography
  - 36px, weight 700, rgb(23, 23, 23)

## Writing New Tests

### Unit Test Example

```typescript
import { calculateDistance } from '../distance';

describe('calculateDistance', () => {
  it('should calculate correct distance', () => {
    const result = calculateDistance(
      { latitude: 37.7749, longitude: -122.4194 },
      { latitude: 34.0522, longitude: -118.2437 }
    );
    expect(result).toBeGreaterThan(550);
    expect(result).toBeLessThan(570);
  });
});
```

### Component Test Example

```typescript
import { render, screen } from '@testing-library/react';
import { EventCard } from '../EventCard';

describe('EventCard', () => {
  it('should render event title', () => {
    render(<EventCard event={mockEvent} />);
    expect(screen.getByTestId('event-title')).toHaveTextContent('Soccer Match');
  });
});
```

### Playwright Visual Test Example

```typescript
import { test, expect } from '@playwright/test';

test('verify card styling', async ({ page }) => {
  await page.goto('/events');
  const card = page.getByTestId('event-card').first();
  
  const bgColor = await card.evaluate(el => 
    getComputedStyle(el).backgroundColor
  );
  expect(bgColor).toBe('rgb(255, 255, 255)');
});
```

## Test Configuration

### Jest Configuration (`jest.config.js`)

- Uses `next/jest` for Next.js compatibility
- Test environment: `jsdom`
- Path mapping: `@/*` to `src/*`
- Coverage threshold: 70% (branches, functions, lines, statements)
- Setup file: `jest.setup.js` (includes jest-dom, geolocation mock)

### Playwright Configuration (`playwright.config.ts`)

- Test directory: `./tests`
- Base URL: `http://localhost:3000`
- Multiple projects for different viewports:
  - Mobile Chrome (375x667)
  - Tablet (768x1024)
  - Desktop Chrome (1280x800)
  - Desktop HD (1920x1080)
- Web server: Starts dev server before tests

## Mock Data

Tests use mock data from `src/mocks/events.ts` for consistent, predictable testing.

## Best Practices

1. **Test user behavior, not implementation details**
   - Test what users see and interact with
   - Use `getByRole`, `getByText`, `getByTestId` from Testing Library

2. **Keep tests isolated**
   - Each test should be independent
   - Use `beforeEach` to reset state

3. **Use descriptive test names**
   - "should render event title" is better than "test 1"

4. **Test accessibility**
   - Verify ARIA attributes
   - Test keyboard navigation
   - Check focus management

5. **Visual tests should be precise**
   - Use exact RGB values for colors
   - Verify pixel-perfect measurements
   - Test across all breakpoints

## Troubleshooting

### Common Issues

**Issue:** Tests can't find modules with `@/` imports
- **Solution:** Check `jest.config.js` has correct `moduleNameMapper`

**Issue:** `toBeInTheDocument` not found
- **Solution:** Ensure `@testing-library/jest-dom` is imported in `jest.setup.js`

**Issue:** Geolocation API not available in tests
- **Solution:** Mock is provided in `jest.setup.js`

**Issue:** Playwright can't start dev server
- **Solution:** Ensure port 3000 is available, or change port in `playwright.config.ts`

**Issue:** Visual tests fail due to font rendering
- **Solution:** This is normal across different systems; consider using Playwright's visual comparison with threshold

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
```

## Coverage Goals

- **Utilities:** 80%+ coverage
- **Components:** 80%+ coverage
- **E2E:** Cover all critical user flows

## Next Steps

1. Install test dependencies (see Prerequisites)
2. Run unit tests: `npm test`
3. Install Playwright browsers: `npx playwright install`
4. Run E2E tests: `npm run test:e2e`
5. Review coverage: `npm run test:coverage`

## Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Testing Library Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
