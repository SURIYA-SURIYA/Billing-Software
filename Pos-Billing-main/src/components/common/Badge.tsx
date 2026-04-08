import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "success" | "danger" | "warning" | "info" | "secondary" | "light" | "dark" | "gradient";
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  pill?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  outlined?: boolean;
  glow?: boolean;
  removable?: boolean;
  onRemove?: () => void;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  className = "",
  size = "md",
  pill = false,
  icon,
  iconPosition = "left",
  outlined = false,
  glow = false,
  removable = false,
  onRemove,
}) => {
  // Variant classes with vibrant colors
  const variantClass = {
    primary: outlined
      ? "text-blue-600 border-2 border-blue-200 bg-blue-50 hover:bg-blue-100"
      : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border border-blue-400",
    success: outlined
      ? "text-emerald-600 border-2 border-emerald-200 bg-emerald-50 hover:bg-emerald-100"
      : "bg-gradient-to-r from-emerald-500 to-green-500 text-white border border-emerald-400",
    danger: outlined
      ? "text-rose-600 border-2 border-rose-200 bg-rose-50 hover:bg-rose-100"
      : "bg-gradient-to-r from-rose-500 to-red-500 text-white border border-rose-400",
    warning: outlined
      ? "text-amber-600 border-2 border-amber-200 bg-amber-50 hover:bg-amber-100"
      : "bg-gradient-to-r from-amber-500 to-orange-500 text-white border border-amber-400",
    info: outlined
      ? "text-cyan-600 border-2 border-cyan-200 bg-cyan-50 hover:bg-cyan-100"
      : "bg-gradient-to-r from-cyan-500 to-blue-400 text-white border border-cyan-400",
    secondary: outlined
      ? "text-slate-600 border-2 border-slate-200 bg-slate-50 hover:bg-slate-100"
      : "bg-gradient-to-r from-slate-600 to-slate-700 text-white border border-slate-500",
    light: "bg-slate-100 text-slate-700 border border-slate-300",
    dark: "bg-slate-900 text-white border border-slate-800",
    gradient: "bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white border-0",
  };

  // Size classes
  const sizeClass = {
    xs: "px-2 py-0.5 text-xs",
    sm: "px-2.5 py-1 text-sm",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  // Icon size based on badge size (kept for potential future use)
  // const iconSize = {
  //   xs: 10,
  //   sm: 12,
  //   md: 14,
  //   lg: 16,
  // }[size];

  // Glow effect classes
  const glowClass = glow
    ? "shadow-lg animate-pulse-glow"
    : "shadow-sm";

  return (
    <span
      className={`
        inline-flex items-center justify-center font-medium
        transition-all duration-200
        ${pill ? "rounded-full" : "rounded-lg"}
        ${variantClass[variant]}
        ${sizeClass[size]}
        ${glowClass}
        ${className}
        hover:scale-105 active:scale-95
        ${removable ? "pr-2" : ""}
      `}
    >
      {/* Left Icon */}
      {icon && iconPosition === "left" && (
        <span className="mr-1.5 flex-shrink-0">
          {icon}
        </span>
      )}

      {/* Badge Content */}
      <span className="whitespace-nowrap">{children}</span>

      {/* Right Icon */}
      {icon && iconPosition === "right" && !removable && (
        <span className="ml-1.5 flex-shrink-0">
          {icon}
        </span>
      )}

      {/* Remove Button */}
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1.5 p-0.5 rounded-full hover:bg-white/20 active:bg-white/30 transition-colors"
          aria-label="Remove badge"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
};

export default Badge;

/* ============================================================================
 * USAGE EXAMPLES
 * ============================================================================
 * 
 * 1. BASIC USAGE:
 *    ------------
 *    <Badge variant="primary">New Order</Badge>
 *    <Badge variant="success">Available</Badge>
 *    <Badge variant="danger">Out of Stock</Badge>
 *    <Badge variant="warning">Low Stock</Badge>
 * 
 * 2. WITH ICONS:
 *    -----------
 *    import { Check, AlertCircle, TrendingUp, Star } from "lucide-react";
 *    
 *    <Badge variant="success" icon={<Check size={14} />}>
 *      Verified
 *    </Badge>
 *    
 *    <Badge variant="danger" icon={<AlertCircle size={14} />} iconPosition="right">
 *      Alert
 *    </Badge>
 * 
 * 3. SIZES:
 *    ------
 *    <Badge variant="primary" size="xs">Extra Small</Badge>
 *    <Badge variant="primary" size="sm">Small</Badge>
 *    <Badge variant="primary" size="md">Medium (Default)</Badge>
 *    <Badge variant="primary" size="lg">Large</Badge>
 * 
 * 4. OUTLINED VARIANTS:
 *    ------------------
 *    <Badge variant="primary" outlined>Outlined Primary</Badge>
 *    <Badge variant="success" outlined>Outlined Success</Badge>
 *    <Badge variant="danger" outlined>Outlined Danger</Badge>
 * 
 * 5. PILL STYLE:
 *    -----------
 *    <Badge variant="primary" pill>Pill Badge</Badge>
 *    <Badge variant="gradient" pill>Gradient Pill</Badge>
 * 
 * 6. GLOW EFFECT:
 *    ------------
 *    <Badge variant="primary" glow>Glowing Badge</Badge>
 *    <Badge variant="warning" glow>⚠️ Attention</Badge>
 * 
 * 7. REMOVABLE BADGES:
 *    -----------------
 *    <Badge 
 *      variant="primary" 
 *      removable 
 *      onRemove={() => console.log('Removed')}
 *    >
 *      Removable Tag
 *    </Badge>
 * 
 * 8. GRADIENT BADGES:
 *    ----------------
 *    <Badge variant="gradient">Premium Feature</Badge>
 *    <Badge variant="gradient" icon={<Star size={14} />}>
 *      Featured
 *    </Badge>
 * 
 * 9. COMPLEX EXAMPLES:
 *    -----------------
 *    // Status badge with icon
 *    <Badge 
 *      variant="success" 
 *      size="sm" 
 *      pill 
 *      icon={<Check size={12} />}
 *    >
 *      Active
 *    </Badge>
 *    
 *    // Warning badge with glow
 *    <Badge 
 *      variant="warning" 
 *      glow 
 *      icon={<AlertCircle size={14} />}
 *      className="animate-pulse"
 *    >
 *      Requires Attention
 *    </Badge>
 *    
 *    // Removable filter badge
 *    <Badge 
 *      variant="secondary" 
 *      outlined 
 *      removable 
 *      onRemove={() => removeFilter('category')}
 *    >
 *      Category: Biryani
 *    </Badge>
 * 
 * 10. IN TABLE/LIST CONTEXT:
 *     ----------------------
 *     <div className="flex gap-2">
 *       <Badge variant="success" size="sm">In Stock</Badge>
 *       <Badge variant="danger" size="sm">Out of Stock</Badge>
 *       <Badge variant="warning" size="sm">Low Stock</Badge>
 *     </div>
 * 
 * 11. WITH CUSTOM CLASSES:
 *     --------------------
 *     <Badge 
 *       variant="primary" 
 *       className="uppercase tracking-wide"
 *     >
 *       Custom Style
 *     </Badge>
 * 
 * 12. ACCESSIBILITY:
 *     --------------
 *     // Screen readers will announce "Remove badge" for removable badges
 *     <Badge variant="primary" removable aria-label="Remove filter">
 *       Filter
 *     </Badge>
 * 
 * ============================================================================
 * PROPS REFERENCE:
 * ============================================================================
 * 
 * variant?: "primary" | "success" | "danger" | "warning" | "info" | "secondary" | "light" | "dark" | "gradient"
 *   - Color variant of the badge
 *   - Default: "primary"
 * 
 * size?: "xs" | "sm" | "md" | "lg"
 *   - Size of the badge
 *   - Default: "md"
 * 
 * className?: string
 *   - Additional CSS classes
 *   - Default: ""
 * 
 * pill?: boolean
 *   - Rounded pill style
 *   - Default: false
 * 
 * icon?: React.ReactNode
 *   - Icon element (e.g., from lucide-react)
 *   - Default: undefined
 * 
 * iconPosition?: "left" | "right"
 *   - Position of the icon
 *   - Default: "left"
 * 
 * outlined?: boolean
 *   - Outlined style instead of filled
 *   - Default: false
 * 
 * glow?: boolean
 *   - Adds glow effect using animate-pulse-glow
 *   - Default: false
 * 
 * removable?: boolean
 *   - Adds remove button
 *   - Default: false
 * 
 * onRemove?: () => void
 *   - Callback when remove button is clicked
 *   - Default: undefined
 * 
 * ============================================================================
 * TAILWIND CSS DEPENDENCIES:
 * ============================================================================
 * 
 * Ensure your Tailwind configuration includes:
 * 1. Gradient colors: from-blue-500, to-cyan-500, etc.
 * 2. Animation classes: animate-pulse-glow (defined in index.css)
 * 3. Border colors for outlined variants
 * 4. Shadow classes: shadow-sm, shadow-lg
 * 
 * ============================================================================
 * ACCESSIBILITY NOTES:
 * ============================================================================
 * 
 * 1. Removable badges have aria-label="Remove badge"
 * 2. Use descriptive text for badges that convey status
 * 3. Consider color contrast for outlined variants
 * 4. Provide alternative text for icon-only badges
 * 
 * ============================================================================
 * PERFORMANCE NOTES:
 * ============================================================================
 * 
 * 1. Icons are cloned with proper size to prevent React warnings
 * 2. Conditional rendering for optional elements
 * 3. CSS transitions for smooth hover effects
 * 4. Minimal re-renders with stable props
 */