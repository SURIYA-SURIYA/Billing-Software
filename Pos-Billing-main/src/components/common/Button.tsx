import React from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "outline" | "ghost" | "gradient";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  children: React.ReactNode;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  pill?: boolean;
  animated?: boolean;
  shadow?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      children,
      disabled,
      className = "",
      fullWidth = false,
      icon,
      iconPosition = "left",
      pill = false,
      animated = true,
      shadow = true,
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseClass = `
      font-semibold transition-all duration-200 flex items-center justify-center gap-2
      disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white
      active:transform active:scale-[0.98]
      relative overflow-hidden
      ${animated ? 'hover:scale-[1.02]' : ''}
      ${pill ? 'rounded-full' : 'rounded-xl'}
      ${fullWidth ? 'w-full' : ''}
    `;

    // Size classes
    const sizeClass = {
      xs: "px-3 py-2 text-xs",
      sm: "px-5 py-2.5 text-sm font-medium",
      md: "px-6 py-3 text-base font-medium",
      lg: "px-7 py-3.5 text-lg font-semibold",
      xl: "px-9 py-4.5 text-xl font-semibold",
    };

    // Variant classes with vibrant gradients
    const variantClass = {
      primary: `
        bg-gradient-to-r from-cyan-600 to-blue-600 
        text-white 
        ${shadow ? 'shadow-lg shadow-blue-500/25' : ''}
        hover:from-cyan-700 hover:to-blue-700 
        active:from-cyan-800 active:to-blue-800
        focus:ring-cyan-500
        border border-transparent
      `,
      secondary: `
        bg-gradient-to-r from-slate-700 to-slate-800 
        text-white 
        ${shadow ? 'shadow-lg shadow-slate-500/25' : ''}
        hover:from-slate-800 hover:to-slate-900 
        active:from-slate-900 active:to-slate-950
        focus:ring-slate-600
        border border-slate-700
      `,
      success: `
        bg-gradient-to-r from-emerald-500 to-green-600 
        text-white 
        ${shadow ? 'shadow-lg shadow-emerald-500/25' : ''}
        hover:from-emerald-600 hover:to-green-700 
        active:from-emerald-700 active:to-green-800
        focus:ring-emerald-500
        border border-transparent
      `,
      danger: `
        bg-gradient-to-r from-rose-500 to-red-600 
        text-white 
        ${shadow ? 'shadow-lg shadow-rose-500/25' : ''}
        hover:from-rose-600 hover:to-red-700 
        active:from-rose-700 active:to-red-800
        focus:ring-rose-500
        border border-transparent
      `,
      warning: `
        bg-gradient-to-r from-amber-500 to-orange-600 
        text-white 
        ${shadow ? 'shadow-lg shadow-amber-500/25' : ''}
        hover:from-amber-600 hover:to-orange-700 
        active:from-amber-700 active:to-orange-800
        focus:ring-amber-500
        border border-transparent
      `,
      gradient: `
        bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 
        text-white 
        ${shadow ? 'shadow-lg shadow-purple-500/25' : ''}
        hover:from-cyan-600 hover:via-blue-600 hover:to-purple-700 
        active:from-cyan-700 active:via-blue-700 active:to-purple-800
        focus:ring-purple-500
        border border-transparent
        bg-[length:200%_auto]
        hover:bg-right
        transition-all duration-500
      `,
      outline: `
        bg-transparent 
        text-slate-700 
        border-2 border-slate-300
        hover:bg-slate-50 
        active:bg-slate-100
        focus:ring-slate-300
        ${shadow ? 'shadow-sm' : ''}
      `,
      ghost: `
        bg-transparent 
        text-slate-700 
        hover:bg-slate-100 
        active:bg-slate-200
        focus:ring-slate-300
        border border-transparent
      `,
    };

    // Icon size based on button size
    const iconSize = {
      xs: 14,
      sm: 16,
      md: 18,
      lg: 20,
      xl: 22,
    }[size];

    return (
      <button
        ref={ref}
        className={`
          ${baseClass}
          ${variantClass[variant]}
          ${sizeClass[size]}
          ${className}
          ${loading ? 'cursor-wait' : ''}
          ${animated ? 'animate-on-hover' : ''}
        `}
        disabled={disabled || loading}
        {...props}
      >
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center rounded-[inherit]">
            <Loader2 
              size={iconSize + 4} 
              className="animate-spin text-white" 
            />
          </div>
        )}

        {/* Left Icon */}
        {icon && iconPosition === "left" && !loading && (
          <span className="flex-shrink-0">
            {icon}
          </span>
        )}

        {/* Button Text */}
        <span className={`flex items-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          {children}
        </span>

        {/* Right Icon */}
        {icon && iconPosition === "right" && !loading && (
          <span className="flex-shrink-0">
            {icon}
          </span>
        )}

        {/* Hover effect */}
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 group-hover:translate-x-full transition-transform duration-700" />

        {/* Custom CSS for animations */}
        <style>{`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-on-hover:hover {
            animation: pulse 0.3s ease-in-out;
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
          }
        `}</style>
      </button>
    );
  }
);

Button.displayName = "Button";

// Export additional button components for common use cases
export const PrimaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="primary" {...props} />
);

export const SuccessButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="success" {...props} />
);

export const DangerButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="danger" {...props} />
);

export const WarningButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="warning" {...props} />
);

export const GradientButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="gradient" {...props} />
);

export const OutlineButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="outline" {...props} />
);

export const GhostButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="ghost" {...props} />
);

export default Button;



// // Basic usage
// <Button variant="primary" size="lg">Submit Order</Button>

// // With icon
// <Button 
//   variant="success" 
//   icon={<Check size={18} />}
//   iconPosition="right"
// >
//   Confirm Payment
// </Button>

// // Loading state
// <Button 
//   variant="gradient" 
//   loading={isLoading}
//   animated={false}
// >
//   Processing...
// </Button>

// // Custom pill button
// <Button 
//   variant="danger" 
//   pill
//   size="sm"
// >
//   Delete Item
// </Button>