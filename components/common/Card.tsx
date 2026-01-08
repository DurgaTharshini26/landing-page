import { LucideIcon } from "lucide-react";

interface CardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  className?: string;
  children?: React.ReactNode;
}

export default function Card({
  title,
  description,
  icon: Icon,
  className = "",
  children,
}: CardProps) {
  return (
    <div
      className={`
        rounded-xl p-6 sm:p-8
        bg-white
        border-2 border-gray-200
        shadow-sm
        transition-all duration-300 
        hover:shadow-xl hover:border-primary
        hover:-translate-y-1
        ${className}
      `}
    >
      {/* Icon + Title Row */}
      <div className="flex items-start gap-4 mb-3">
        {Icon && (
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" strokeWidth={2} />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
            {title}
          </h3>
        </div>
      </div>

      {description && (
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          {description}
        </p>
      )}

      {children}
    </div>
  );
}