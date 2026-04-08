import React from "react";

interface LoaderProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  text?: string;
  fullScreen?: boolean;
  variant?: "primary" | "secondary" | "success" | "danger";
  className?: string;
}

const Loader: React.FC<LoaderProps> = ({ 
  size = "md", 
  text, 
  fullScreen = false, 
  variant = "primary",
  className = ""
}) => {
  const sizeClass = {
    xs: "w-4 h-4 border-2",
    sm: "w-6 h-6 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
    xl: "w-16 h-16 border-4",
  };

  const variantClass = {
    primary: "border-blue-200 border-t-blue-600",
    secondary: "border-slate-200 border-t-slate-600",
    success: "border-emerald-200 border-t-emerald-600",
    danger: "border-rose-200 border-t-rose-600",
  };

  const content = (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      <div className="relative">
        <div
          className={`rounded-full animate-spin ${sizeClass[size]} ${variantClass[variant]}`}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-1/2 h-1/2 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-600/10 animate-pulse`} />
        </div>
      </div>
      {text && (
        <div className="text-center">
          <p className="text-slate-700 font-medium">{text}</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" />
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce delay-100" />
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce delay-200" />
          </div>
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/90 backdrop-blur-sm z-50">
        <div className="animate-fade-in">
          {content}
        </div>
      </div>
    );
  }

  return content;
};

export default Loader;