import { LucideIcon, Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionButtonLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  actionButtonLabel,
  onAction
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-10 bg-white border border-gray-100 rounded-2xl shadow-sm">
      <div className="p-4 bg-gray-50 rounded-full mb-4 text-gray-400">
        <Icon className="w-10 h-10" strokeWidth={1.5} />
      </div>
      <h3 className="text-base font-bold text-gray-800 tracking-tight">{title}</h3>
      <p className="text-sm text-gray-400 max-w-sm mt-1 mb-6 font-medium leading-relaxed">{description}</p>
      
      {actionButtonLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
        >
          {actionButtonLabel}
        </button>
      )}
    </div>
  );
}
