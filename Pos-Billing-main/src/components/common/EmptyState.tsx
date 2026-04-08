import React from "react";
import Button from "./Button";
import { Package, Search, AlertCircle, Plus, RefreshCw } from "lucide-react";

interface EmptyStateProps {
  icon?: "package" | "search" | "alert" | "custom";
  customIcon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "outline";
    icon?: React.ReactNode;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "package",
  customIcon,
  title,
  description,
  action,
  secondaryAction,
  className = "",
}) => {
  const getIcon = () => {
    if (customIcon) return customIcon;
    
    const iconProps = { size: 48, className: "text-slate-400" };
    switch (icon) {
      case "package":
        return <Package {...iconProps} />;
      case "search":
        return <Search {...iconProps} />;
      case "alert":
        return <AlertCircle {...iconProps} />;
      default:
        return <Package {...iconProps} />;
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}>
      {/* Icon */}
      <div className="mb-6">
        <div className="w-24 h-24 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>

      {/* Description */}
      {description && (
        <p className="text-slate-600 max-w-md mb-8 text-lg">{description}</p>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        {action && (
          <Button
            variant={action.variant || "primary"}
            size="lg"
            onClick={action.onClick}
            icon={action.icon || <Plus size={20} />}
            className="min-w-[200px]"
          >
            {action.label}
          </Button>
        )}
        
        {secondaryAction && (
          <Button
            variant="outline"
            size="lg"
            onClick={secondaryAction.onClick}
            icon={<RefreshCw size={20} />}
            className="min-w-[200px]"
          >
            {secondaryAction.label}
          </Button>
        )}
      </div>

      {/* Tips */}
      <div className="mt-8 text-sm text-slate-500">
        <p>Need help? Check our documentation or contact support.</p>
      </div>
    </div>
  );
};

export default EmptyState;