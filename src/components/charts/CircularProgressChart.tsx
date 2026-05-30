import { getSuccessHexColor } from '../../utils/calculations';

interface CircularProgressChartProps {
  value: number; // 0-100
  size?: number; // width/height in px
  strokeWidth?: number;
  title?: string;
  subtitle?: string;
}

export default function CircularProgressChart({
  value,
  size = 180,
  strokeWidth = 12,
  title,
  subtitle
}: CircularProgressChartProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (clampedValue / 100) * circumference;
  const hexColor = getSuccessHexColor(clampedValue);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="relative" style={{ width: size, height: size }}>
        {/* SVG Circle Drawing */}
        <svg className="w-full h-full transform -rotate-90">
          {/* Background Track */}
          <circle
            className="text-gray-100"
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          {/* Progress Circle */}
          <circle
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke={hexColor}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Inner Label overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-bold tracking-tight text-gray-800" style={{ color: hexColor }}>
            %{clampedValue}
          </span>
          {subtitle && (
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mt-1">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {title && (
        <span className="text-sm font-semibold text-gray-700 mt-4 text-center">
          {title}
        </span>
      )}
    </div>
  );
}
