/**
 * Component tests for RadiusSelector
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { RadiusSelector } from '../RadiusSelector';

describe('RadiusSelector', () => {
  const defaultOptions = [1, 5, 10, 25, 50];
  const defaultProps = {
    value: 10,
    onChange: jest.fn(),
    options: defaultOptions,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with label', () => {
    render(<RadiusSelector {...defaultProps} />);

    expect(screen.getByText('Search Radius')).toBeInTheDocument();
  });

  it('should render select element with test id', () => {
    render(<RadiusSelector {...defaultProps} />);

    expect(screen.getByTestId('radius-selector')).toBeInTheDocument();
  });

  it('should display all options', () => {
    render(<RadiusSelector {...defaultProps} />);

    defaultOptions.forEach((radius) => {
      expect(screen.getByText(`Within ${radius} km`)).toBeInTheDocument();
    });
  });

  it('should have correct value selected', () => {
    render(<RadiusSelector {...defaultProps} value={25} />);

    const select = screen.getByTestId('radius-selector') as HTMLSelectElement;
    expect(select.value).toBe('25');
  });

  it('should call onChange when selection changes', () => {
    const handleChange = jest.fn();
    render(<RadiusSelector {...defaultProps} onChange={handleChange} />);

    const select = screen.getByTestId('radius-selector');
    fireEvent.change(select, { target: { value: '25' } });

    expect(handleChange).toHaveBeenCalledWith(25);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('should handle different radius values', () => {
    const handleChange = jest.fn();
    render(<RadiusSelector {...defaultProps} onChange={handleChange} />);

    const select = screen.getByTestId('radius-selector');

    fireEvent.change(select, { target: { value: '1' } });
    expect(handleChange).toHaveBeenCalledWith(1);

    fireEvent.change(select, { target: { value: '50' } });
    expect(handleChange).toHaveBeenCalledWith(50);
  });

  it('should have proper styling classes', () => {
    render(<RadiusSelector {...defaultProps} />);

    const select = screen.getByTestId('radius-selector');
    expect(select).toHaveClass('h-11');
    expect(select).toHaveClass('rounded-lg');
    expect(select).toHaveClass('border-[#E5E7EB]');
    expect(select).toHaveClass('bg-[#FFFFFF]');
    expect(select).toHaveClass('text-[#171717]');
  });

  it('should have focus styling classes', () => {
    render(<RadiusSelector {...defaultProps} />);

    const select = screen.getByTestId('radius-selector');
    expect(select).toHaveClass('focus:border-[#2563EB]');
    expect(select).toHaveClass('focus:ring-2');
    expect(select).toHaveClass('focus:ring-[#2563EB]');
  });

  it('should have correct option test ids', () => {
    render(<RadiusSelector {...defaultProps} />);

    defaultOptions.forEach((radius) => {
      const option = screen.getByTestId(`radius-option-${radius}`);
      expect(option).toBeInTheDocument();
      expect(option).toHaveValue(radius.toString());
    });
  });

  it('should work with custom options', () => {
    const customOptions = [2, 15, 30];
    render(<RadiusSelector {...defaultProps} options={customOptions} />);

    customOptions.forEach((radius) => {
      expect(screen.getByText(`Within ${radius} km`)).toBeInTheDocument();
    });

    // Original options should not be present
    expect(screen.queryByText('Within 1 km')).not.toBeInTheDocument();
  });

  it('should have accessible label association', () => {
    render(<RadiusSelector {...defaultProps} />);

    const select = screen.getByTestId('radius-selector');
    expect(select).toHaveAttribute('id', 'radius-selector');

    const label = screen.getByText('Search Radius');
    expect(label).toHaveAttribute('for', 'radius-selector');
  });

  it('should be keyboard navigable', () => {
    render(<RadiusSelector {...defaultProps} />);

    const select = screen.getByTestId('radius-selector');
    select.focus();
    expect(select).toHaveFocus();
  });
});
