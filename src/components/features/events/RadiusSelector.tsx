/**
 * RadiusSelector Component
 * Allows users to select search radius with visual feedback
 */

'use client';

interface RadiusSelectorProps {
  value: number;
  onChange: (radius: number) => void;
  options: number[];
}

export function RadiusSelector({ value, onChange, options }: RadiusSelectorProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="radius-selector"
        className="block text-sm font-medium text-[#171717] mb-2"
      >
        Search Radius
      </label>
      <select
        id="radius-selector"
        data-testid="radius-selector"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-4 text-base text-[#171717] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-opacity-20 transition-colors duration-200"
      >
        {options.map((radius) => (
          <option
            key={radius}
            value={radius}
            data-testid={`radius-option-${radius}`}
          >
            Within {radius} km
          </option>
        ))}
      </select>
    </div>
  );
}
