/**
 * Component tests for EmptyState
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { EmptyState } from '../EmptyState';

describe('EmptyState', () => {
  it('should render with message', () => {
    render(<EmptyState message="No events found" />);

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByTestId('empty-state-message')).toHaveTextContent('No events found');
  });

  it('should render with message and description', () => {
    render(
      <EmptyState
        message="No events found"
        description="Try adjusting your search radius"
      />
    );

    expect(screen.getByText('Try adjusting your search radius')).toBeInTheDocument();
  });

  it('should render action button when provided', () => {
    const handleAction = jest.fn();
    render(
      <EmptyState
        message="No events found"
        action={{
          label: 'Try Again',
          onClick: handleAction,
        }}
      />
    );

    const actionButton = screen.getByTestId('empty-state-action');
    expect(actionButton).toBeInTheDocument();
    expect(actionButton).toHaveTextContent('Try Again');
  });

  it('should call action onClick when button is clicked', () => {
    const handleAction = jest.fn();
    render(
      <EmptyState
        message="No events found"
        action={{
          label: 'Try Again',
          onClick: handleAction,
        }}
      />
    );

    const actionButton = screen.getByTestId('empty-state-action');
    fireEvent.click(actionButton);

    expect(handleAction).toHaveBeenCalledTimes(1);
  });

  it('should not render action button when not provided', () => {
    render(<EmptyState message="No events found" />);

    expect(screen.queryByTestId('empty-state-action')).not.toBeInTheDocument();
  });

  it('should have proper text styling', () => {
    render(
      <EmptyState
        message="No events found"
        description="Try adjusting your search"
      />
    );

    const message = screen.getByTestId('empty-state-message');
    expect(message).toHaveClass('text-[#171717]');

    const description = screen.getByText('Try adjusting your search');
    expect(description).toHaveClass('text-[#737373]');
  });

  it('should be centered', () => {
    render(<EmptyState message="No events found" />);

    const container = screen.getByTestId('empty-state');
    expect(container).toHaveClass('items-center');
    expect(container).toHaveClass('justify-center');
    expect(container).toHaveClass('text-center');
  });

  it('should display icon', () => {
    render(<EmptyState message="No events found" />);

    // Search icon 🔍
    expect(screen.getByText('🔍')).toBeInTheDocument();
  });

  it('should have proper button styling when action is provided', () => {
    render(
      <EmptyState
        message="No events found"
        action={{
          label: 'Try Again',
          onClick: jest.fn(),
        }}
      />
    );

    const button = screen.getByTestId('empty-state-action');
    expect(button).toHaveClass('bg-[#2563EB]');
    expect(button).toHaveClass('hover:bg-[#1D4ED8]');
  });
});
