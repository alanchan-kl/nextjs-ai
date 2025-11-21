/**
 * Playwright Visual Tests for EventCard
 * Tests exact design specifications across multiple viewports
 */

import { test, expect } from '@playwright/test';

test.describe('EventCard Visual Specifications', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to events page where EventCards are displayed
    await page.goto('/events');
    // Wait for events to load
    await page.waitForSelector('[data-testid="event-card"]', { timeout: 10000 });
  });

  test('Desktop (1280x800) - EventCard design specifications', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    
    const issues: Array<{ aspect: string; expected: string; actual: string }> = [];
    const card = page.getByTestId('event-card').first();

    // Background Color Verification
    const bgColor = await card.evaluate(el => getComputedStyle(el).backgroundColor);
    if (bgColor !== 'rgb(255, 255, 255)') {
      issues.push({
        aspect: 'Card background color',
        expected: 'rgb(255, 255, 255) [#FFFFFF]',
        actual: bgColor,
      });
    }

    // Border Verification
    const borderWidth = await card.evaluate(el => getComputedStyle(el).borderWidth);
    const borderColor = await card.evaluate(el => getComputedStyle(el).borderColor);
    if (borderWidth !== '1px') {
      issues.push({
        aspect: 'Card border width',
        expected: '1px',
        actual: borderWidth,
      });
    }
    if (borderColor !== 'rgb(229, 231, 235)') {
      issues.push({
        aspect: 'Card border color',
        expected: 'rgb(229, 231, 235) [#E5E7EB]',
        actual: borderColor,
      });
    }

    // Border Radius Verification
    const borderRadius = await card.evaluate(el => getComputedStyle(el).borderRadius);
    if (borderRadius !== '12px') {
      issues.push({
        aspect: 'Card border radius',
        expected: '12px',
        actual: borderRadius,
      });
    }

    // Padding Verification
    const padding = await card.evaluate(el => getComputedStyle(el).padding);
    if (padding !== '24px') {
      issues.push({
        aspect: 'Card padding',
        expected: '24px',
        actual: padding,
      });
    }

    // Title Typography
    const title = page.getByTestId('event-title').first();
    const titleSize = await title.evaluate(el => getComputedStyle(el).fontSize);
    const titleWeight = await title.evaluate(el => getComputedStyle(el).fontWeight);
    const titleColor = await title.evaluate(el => getComputedStyle(el).color);

    if (titleSize !== '18px') {
      issues.push({
        aspect: 'Event title font size',
        expected: '18px',
        actual: titleSize,
      });
    }
    if (titleWeight !== '600') {
      issues.push({
        aspect: 'Event title font weight',
        expected: '600',
        actual: titleWeight,
      });
    }
    if (titleColor !== 'rgb(23, 23, 23)') {
      issues.push({
        aspect: 'Event title color',
        expected: 'rgb(23, 23, 23) [#171717]',
        actual: titleColor,
      });
    }

    // Metadata Text Color
    const sportLabel = page.getByTestId('event-sport').first();
    const sportColor = await sportLabel.evaluate(el => getComputedStyle(el).color);
    if (sportColor !== 'rgb(115, 115, 115)') {
      issues.push({
        aspect: 'Sport label color',
        expected: 'rgb(115, 115, 115) [#737373]',
        actual: sportColor,
      });
    }

    // Transition Duration
    const transition = await card.evaluate(el => getComputedStyle(el).transition);
    if (!transition.includes('200ms') && !transition.includes('0.2s')) {
      issues.push({
        aspect: 'Card transition duration',
        expected: '200ms',
        actual: transition,
      });
    }

    // Report all issues
    if (issues.length > 0) {
      console.log('\n=== Visual Discrepancies Found (Desktop 1280x800) ===');
      issues.forEach(issue => {
        console.log(`\n${issue.aspect}:`);
        console.log(`  Expected: ${issue.expected}`);
        console.log(`  Actual:   ${issue.actual}`);
      });
    }

    expect(issues, `Found ${issues.length} visual discrepancies`).toHaveLength(0);
  });

  test('Mobile (375x667) - EventCard responsive design', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    const issues: Array<{ aspect: string; expected: string; actual: string }> = [];
    const card = page.getByTestId('event-card').first();

    // Card should be full width on mobile
    const cardWidth = await card.evaluate(el => el.getBoundingClientRect().width);
    const viewportWidth = 375;
    const expectedMinWidth = viewportWidth - 48; // accounting for padding

    if (cardWidth < expectedMinWidth) {
      issues.push({
        aspect: 'Card width on mobile',
        expected: `>= ${expectedMinWidth}px (full width minus padding)`,
        actual: `${cardWidth}px`,
      });
    }

    // Same color and styling checks as desktop
    const bgColor = await card.evaluate(el => getComputedStyle(el).backgroundColor);
    if (bgColor !== 'rgb(255, 255, 255)') {
      issues.push({
        aspect: 'Card background color',
        expected: 'rgb(255, 255, 255)',
        actual: bgColor,
      });
    }

    if (issues.length > 0) {
      console.log('\n=== Visual Discrepancies Found (Mobile 375x667) ===');
      issues.forEach(issue => {
        console.log(`\n${issue.aspect}:`);
        console.log(`  Expected: ${issue.expected}`);
        console.log(`  Actual:   ${issue.actual}`);
      });
    }

    expect(issues).toHaveLength(0);
  });

  test('Tablet (768x1024) - EventList grid layout', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    
    const issues: Array<{ aspect: string; expected: string; actual: string }> = [];
    const container = page.getByTestId('event-list-container');

    // Grid should have 2 columns on tablet
    const gridTemplateColumns = await container.evaluate(
      el => getComputedStyle(el).gridTemplateColumns
    );
    
    const columnCount = gridTemplateColumns.split(' ').length;
    if (columnCount !== 2) {
      issues.push({
        aspect: 'Grid columns on tablet',
        expected: '2 columns',
        actual: `${columnCount} columns`,
      });
    }

    // Gap should be 20px
    const gap = await container.evaluate(el => getComputedStyle(el).gap);
    if (gap !== '20px') {
      issues.push({
        aspect: 'Grid gap',
        expected: '20px',
        actual: gap,
      });
    }

    if (issues.length > 0) {
      console.log('\n=== Visual Discrepancies Found (Tablet 768x1024) ===');
      issues.forEach(issue => {
        console.log(`\n${issue.aspect}:`);
        console.log(`  Expected: ${issue.expected}`);
        console.log(`  Actual:   ${issue.actual}`);
      });
    }

    expect(issues).toHaveLength(0);
  });

  test('Desktop HD (1920x1080) - EventList grid layout', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    const issues: Array<{ aspect: string; expected: string; actual: string }> = [];
    const container = page.getByTestId('event-list-container');

    // Grid should have 3 columns on desktop
    const gridTemplateColumns = await container.evaluate(
      el => getComputedStyle(el).gridTemplateColumns
    );
    
    const columnCount = gridTemplateColumns.split(' ').length;
    if (columnCount !== 3) {
      issues.push({
        aspect: 'Grid columns on desktop',
        expected: '3 columns',
        actual: `${columnCount} columns`,
      });
    }

    if (issues.length > 0) {
      console.log('\n=== Visual Discrepancies Found (Desktop HD 1920x1080) ===');
      issues.forEach(issue => {
        console.log(`\n${issue.aspect}:`);
        console.log(`  Expected: ${issue.expected}`);
        console.log(`  Actual:   ${issue.actual}`);
      });
    }

    expect(issues).toHaveLength(0);
  });

  test('EventCard hover state', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    
    const card = page.getByTestId('event-card').first();

    // Get initial border color
    const initialBorderColor = await card.evaluate(
      el => getComputedStyle(el).borderColor
    );

    // Hover over the card
    await card.hover();

    // Wait a bit for transition
    await page.waitForTimeout(250);

    // Get hover border color
    const hoverBorderColor = await card.evaluate(
      el => getComputedStyle(el).borderColor
    );

    // Border color should change on hover (from #E5E7EB to #D1D5DB)
    expect(initialBorderColor).not.toBe(hoverBorderColor);
  });

  test('Page title typography', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    
    const issues: Array<{ aspect: string; expected: string; actual: string }> = [];
    const title = page.locator('h1').first();

    const fontSize = await title.evaluate(el => getComputedStyle(el).fontSize);
    const fontWeight = await title.evaluate(el => getComputedStyle(el).fontWeight);
    const color = await title.evaluate(el => getComputedStyle(el).color);

    if (fontSize !== '36px') {
      issues.push({
        aspect: 'Page title font size',
        expected: '36px',
        actual: fontSize,
      });
    }

    if (fontWeight !== '700') {
      issues.push({
        aspect: 'Page title font weight',
        expected: '700 (bold)',
        actual: fontWeight,
      });
    }

    if (color !== 'rgb(23, 23, 23)') {
      issues.push({
        aspect: 'Page title color',
        expected: 'rgb(23, 23, 23) [#171717]',
        actual: color,
      });
    }

    if (issues.length > 0) {
      console.log('\n=== Page Title Visual Discrepancies ===');
      issues.forEach(issue => {
        console.log(`\n${issue.aspect}:`);
        console.log(`  Expected: ${issue.expected}`);
        console.log(`  Actual:   ${issue.actual}`);
      });
    }

    expect(issues).toHaveLength(0);
  });
});
