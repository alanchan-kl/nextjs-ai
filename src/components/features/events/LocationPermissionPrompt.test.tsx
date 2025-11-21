/**
 * Component tests for LocationPermissionPrompt
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LocationPermissionPrompt } from '../LocationPermissionPrompt';

// Mock navigator.geolocation
const mockGeolocation = {
  getCurrentPosition: jest.fn(),
  watchPosition: jest.fn(),
  clearWatch: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
  (global.navigator as any).geolocation = mockGeolocation;
});

describe('LocationPermissionPrompt', () => {
  const defaultProps = {
    onPermissionGranted: jest.fn(),
    onPermissionDenied: jest.fn(),
    onSkip: jest.fn(),
  };

  it('should render with title and description', () => {
    render(<LocationPermissionPrompt {...defaultProps} />);

    expect(screen.getByTestId('location-prompt')).toBeInTheDocument();
    expect(screen.getByTestId('location-prompt-title')).toHaveTextContent('Enable Location Services');
    expect(screen.getByText(/To show you nearby sports events/)).toBeInTheDocument();
  });

  it('should render enable location button', () => {
    render(<LocationPermissionPrompt {...defaultProps} />);

    const button = screen.getByTestId('location-prompt-button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Enable Location');
  });

  it('should render skip button', () => {
    render(<LocationPermissionPrompt {...defaultProps} />);

    const skipButton = screen.getByTestId('location-prompt-skip');
    expect(skipButton).toBeInTheDocument();
    expect(skipButton).toHaveTextContent('Browse Without Location');
  });

  it('should call onSkip when skip button is clicked', () => {
    const handleSkip = jest.fn();
    render(<LocationPermissionPrompt {...defaultProps} onSkip={handleSkip} />);

    const skipButton = screen.getByTestId('location-prompt-skip');
    fireEvent.click(skipButton);

    expect(handleSkip).toHaveBeenCalledTimes(1);
  });

  it('should request geolocation when enable button is clicked', async () => {
    const handleGranted = jest.fn();
    mockGeolocation.getCurrentPosition.mockImplementation((success) => {
      success({
        coords: {
          latitude: 37.7749,
          longitude: -122.4194,
          accuracy: 10,
        },
      });
    });

    render(<LocationPermissionPrompt {...defaultProps} onPermissionGranted={handleGranted} />);

    const button = screen.getByTestId('location-prompt-button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockGeolocation.getCurrentPosition).toHaveBeenCalled();
      expect(handleGranted).toHaveBeenCalledWith({
        latitude: 37.7749,
        longitude: -122.4194,
        accuracy: 10,
      });
    });
  });

  it('should call onPermissionDenied when geolocation fails', async () => {
    const handleDenied = jest.fn();
    mockGeolocation.getCurrentPosition.mockImplementation((success, error) => {
      error({
        code: 1,
        message: 'User denied geolocation',
      });
    });

    render(<LocationPermissionPrompt {...defaultProps} onPermissionDenied={handleDenied} />);

    const button = screen.getByTestId('location-prompt-button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(handleDenied).toHaveBeenCalled();
    });
  });

  it('should show loading state when isLoading is true', () => {
    render(<LocationPermissionPrompt {...defaultProps} isLoading={true} />);

    expect(screen.getByText('Requesting location...')).toBeInTheDocument();
  });

  it('should disable buttons when isLoading is true', () => {
    render(<LocationPermissionPrompt {...defaultProps} isLoading={true} />);

    const enableButton = screen.getByTestId('location-prompt-button');
    const skipButton = screen.getByTestId('location-prompt-skip');

    expect(enableButton).toBeDisabled();
    expect(skipButton).toBeDisabled();
  });

  it('should have proper styling', () => {
    render(<LocationPermissionPrompt {...defaultProps} />);

    const container = screen.getByTestId('location-prompt');
    expect(container).toHaveClass('max-w-[480px]');
    expect(container).toHaveClass('rounded-2xl');
    expect(container).toHaveClass('bg-[#FFFFFF]');
    expect(container).toHaveClass('p-8');
  });

  it('should have proper button styling', () => {
    render(<LocationPermissionPrompt {...defaultProps} />);

    const enableButton = screen.getByTestId('location-prompt-button');
    expect(enableButton).toHaveClass('bg-[#2563EB]');
    expect(enableButton).toHaveClass('hover:bg-[#1D4ED8]');

    const skipButton = screen.getByTestId('location-prompt-skip');
    expect(skipButton).toHaveClass('hover:bg-[#F3F4F6]');
  });

  it('should display icon', () => {
    render(<LocationPermissionPrompt {...defaultProps} />);

    expect(screen.getByText('📍')).toBeInTheDocument();
  });

  it('should call onPermissionDenied when geolocation is not supported', async () => {
    const handleDenied = jest.fn();
    (global.navigator as any).geolocation = undefined;

    render(<LocationPermissionPrompt {...defaultProps} onPermissionDenied={handleDenied} />);

    const button = screen.getByTestId('location-prompt-button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(handleDenied).toHaveBeenCalled();
    });
  });
});
