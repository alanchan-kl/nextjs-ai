/**
 * EmptyState Component
 * Displays a friendly message when no events are found
 */

interface EmptyStateProps {
  message: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ message, description, action }: EmptyStateProps) {
  return (
    <div
      data-testid="empty-state"
      className="flex flex-col items-center justify-center py-12 px-6 text-center"
    >
      <div className="text-6xl mb-4" aria-hidden="true">
        🔍
      </div>
      <h3
        data-testid="empty-state-message"
        className="text-xl font-semibold text-[#171717] mb-2"
      >
        {message}
      </h3>
      {description && (
        <p className="text-base text-[#737373] max-w-md mb-6">{description}</p>
      )}
      {action && (
        <button
          data-testid="empty-state-action"
          onClick={action.onClick}
          className="inline-flex items-center px-6 py-3 rounded-lg bg-[#2563EB] text-white font-medium text-base hover:bg-[#1D4ED8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-opacity-50"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
