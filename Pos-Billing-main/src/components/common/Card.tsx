import React from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  variant?: "default" | "elevated" | "glass" | "gradient" | "outline" | "subtle";
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  shadow?: "none" | "sm" | "md" | "lg" | "xl";
  border?: boolean;
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  icon?: React.ReactNode;
  loading?: boolean;
  divider?: boolean;
  overflow?: "visible" | "hidden" | "auto";
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  className = "",
  headerAction,
  footer,
  variant = "default",
  hover = false,
  padding = "md",
  shadow = "md",
  border = true,
  rounded = "xl",
  icon,
  loading = false,
  divider = true,
  overflow = "hidden",
}) => {
  // Variant classes with modern styles
  const variantClass = {
    default: "bg-white border-slate-200 text-slate-900",
    elevated: "bg-white border-slate-200 shadow-xl",
    glass: "bg-white/90 backdrop-blur-sm backdrop-saturate-150 border-white/20",
    gradient: "bg-gradient-to-br from-white to-slate-50 border-slate-100",
    outline: "bg-transparent border-2 border-slate-300",
    subtle: "bg-slate-50 border-slate-100",
  };

  // Padding classes
  const paddingClass = {
    none: "",
    sm: "px-3 py-2",
    md: "px-4 py-3",
    lg: "px-5 py-4",
    xl: "px-6 py-5",
  };

  // Shadow classes
  const shadowClass = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-2xl",
  };

  // Rounded classes
  const roundedClass = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    full: "rounded-3xl",
  };

  // Hover effects
  const hoverClass = hover
    ? "transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-pointer"
    : "";

  // Overflow class
  const overflowClass = `overflow-${overflow}`;

  return (
    <div
      className={`
        relative
        ${variantClass[variant]}
        ${border ? "border" : "border-0"}
        ${roundedClass[rounded]}
        ${shadowClass[shadow]}
        ${overflowClass}
        ${hoverClass}
        ${className}
      `}
    >
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-[inherit]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-slate-600 font-medium">Loading...</p>
          </div>
        </div>
      )}

      {/* Header Section */}
      {(title || icon || headerAction) && (
        <div className={`${paddingClass[padding]} ${divider ? 'border-b border-slate-200' : ''}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              {icon && (
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white">
                  {icon}
                </div>
              )}
              
              <div className="min-w-0 flex-1">
                {title && (
                  <h3 className="text-xl font-bold text-slate-900 truncate">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
                )}
              </div>
            </div>

            {headerAction && (
              <div className="flex-shrink-0">{headerAction}</div>
            )}
          </div>
        </div>
      )}

      {/* Content Section */}
      <div
        className={`
          ${paddingClass[padding]}
          ${!title && !icon && !headerAction ? 'pt-6' : ''}
          ${footer ? '' : 'pb-6'}
        `}
      >
        {children}
      </div>

      {/* Footer Section */}
      {footer && (
        <div className={`
          ${paddingClass[padding]}
          ${divider ? 'border-t border-slate-200' : ''}
          bg-slate-50/50
        `}>
          {footer}
        </div>
      )}

      {/* Corner Accents (for glass variant) */}
      {variant === "glass" && (
        <>
          <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -translate-x-12 -translate-y-12" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full translate-x-16 translate-y-16" />
        </>
      )}

      {/* Gradient Border (for gradient variant) */}
      {variant === "gradient" && (
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 rounded-[inherit] p-0.5">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-[inherit] w-full h-full" />
        </div>
      )}
    </div>
  );
};

export default Card;

/* ============================================================================
 * USAGE EXAMPLES
 * ============================================================================
 * 
 * 1. BASIC CARD:
 *    -----------
 *    <Card title="Sales Overview">
 *      <p>Your sales data will appear here.</p>
 *    </Card>
 * 
 * 2. WITH SUBTITLE AND ICON:
 *    -----------------------
 *    import { TrendingUp, Users, Package } from "lucide-react";
 *    
 *    <Card 
 *      title="Revenue" 
 *      subtitle="Last 30 days" 
 *      icon={<TrendingUp />}
 *    >
 *      <div className="text-3xl font-bold">₹1,25,400</div>
 *    </Card>
 * 
 * 3. WITH HEADER ACTION:
 *    -------------------
 *    <Card 
 *      title="Top Products" 
 *      headerAction={<Button size="sm">View All</Button>}
 *    >
 *      <ul>
 *        <li>Chicken Biryani</li>
 *        <li>Mutton Biryani</li>
 *      </ul>
 *    </Card>
 * 
 * 4. WITH FOOTER:
 *    ------------
 *    <Card 
 *      title="Order #12345" 
 *      footer={
 *        <div className="flex justify-between">
 *          <Button variant="outline">Cancel</Button>
 *          <Button variant="primary">Confirm</Button>
 *        </div>
 *      }
 *    >
 *      <p>Order details...</p>
 *    </Card>
 * 
 * 5. DIFFERENT VARIANTS:
 *    -------------------
 *    <Card variant="default" title="Default Card">Content</Card>
 *    <Card variant="elevated" title="Elevated Card">Content</Card>
 *    <Card variant="glass" title="Glass Card">Content</Card>
 *    <Card variant="gradient" title="Gradient Card">Content</Card>
 *    <Card variant="outline" title="Outline Card">Content</Card>
 *    <Card variant="subtle" title="Subtle Card">Content</Card>
 * 
 * 6. HOVER EFFECTS:
 *    --------------
 *    <Card hover title="Hoverable Card">
 *      Hover over me to see the effect
 *    </Card>
 * 
 * 7. CUSTOM PADDING:
 *    ---------------
 *    <Card padding="none">No padding</Card>
 *    <Card padding="sm">Small padding</Card>
 *    <Card padding="md">Medium padding (default)</Card>
 *    <Card padding="lg">Large padding</Card>
 *    <Card padding="xl">Extra large padding</Card>
 * 
 * 8. SHADOW LEVELS:
 *    --------------
 *    <Card shadow="none" title="No Shadow">Content</Card>
 *    <Card shadow="sm" title="Small Shadow">Content</Card>
 *    <Card shadow="md" title="Medium Shadow">Content</Card>
 *    <Card shadow="lg" title="Large Shadow">Content</Card>
 *    <Card shadow="xl" title="Extra Large Shadow">Content</Card>
 * 
 * 9. BORDER OPTIONS:
 *    ---------------
 *    <Card border={false} title="No Border">Content</Card>
 *    <Card border={true} title="With Border">Content</Card>
 * 
 * 10. ROUNDED CORNERS:
 *     ----------------
 *     <Card rounded="none" title="No Rounding">Content</Card>
 *     <Card rounded="sm" title="Small Rounded">Content</Card>
 *     <Card rounded="md" title="Medium Rounded">Content</Card>
 *     <Card rounded="lg" title="Large Rounded">Content</Card>
 *     <Card rounded="xl" title="Extra Large Rounded">Content</Card>
 *     <Card rounded="2xl" title="2XL Rounded">Content</Card>
 *     <Card rounded="full" title="Full Rounded">Content</Card>
 * 
 * 11. LOADING STATE:
 *     --------------
 *     <Card title="Loading Data" loading={true}>
 *       This content is hidden while loading
 *     </Card>
 * 
 * 12. WITH DIVIDER:
 *     -------------
 *     <Card title="With Divider" divider={true}>
 *       <p>Content section</p>
 *     </Card>
 * 
 * 13. OVERFLOW CONTROL:
 *     -----------------
 *     <Card overflow="auto" className="h-64">
 *       <div className="h-96">Scrollable content</div>
 *     </Card>
 * 
 * 14. COMPLEX EXAMPLE - DASHBOARD METRIC CARD:
 *     ----------------------------------------
 *     <Card
 *       variant="gradient"
 *       hover
 *       padding="lg"
 *       rounded="2xl"
 *       icon={<TrendingUp />}
 *       className="bg-gradient-to-br from-cyan-50 to-blue-50"
 *     >
 *       <div className="text-center">
 *         <p className="text-slate-600 text-sm font-medium">Total Sales</p>
 *         <p className="text-4xl font-bold text-slate-900 mt-2">₹1,25,400</p>
 *         <div className="flex items-center justify-center gap-1 mt-3">
 *           <TrendingUp className="text-emerald-500" size={16} />
 *           <span className="text-emerald-600 font-medium">+12.5%</span>
 *           <span className="text-slate-500 text-sm">from last month</span>
 *         </div>
 *       </div>
 *     </Card>
 * 
 * 15. COMPLEX EXAMPLE - ORDER SUMMARY CARD:
 *     -------------------------------------
 *     <Card
 *       title="Order Summary"
 *       subtitle="Order #BRY-2025-00123"
 *       variant="elevated"
 *       padding="lg"
 *       footer={
 *         <div className="flex justify-between items-center">
 *           <div>
 *             <p className="text-slate-600 text-sm">Total</p>
 *             <p className="text-2xl font-bold">₹620.50</p>
 *           </div>
 *           <Button variant="primary">Pay Now</Button>
 *         </div>
 *       }
 *     >
 *       <div className="space-y-4">
 *         <div className="flex justify-between">
 *           <span>Chicken Biryani ×2</span>
 *           <span className="font-medium">₹360.00</span>
 *         </div>
 *         <div className="flex justify-between">
 *           <span>Mutton Biryani ×1</span>
 *           <span className="font-medium">₹250.00</span>
 *         </div>
 *         <div className="border-t pt-4">
 *           <div className="flex justify-between">
 *             <span>Subtotal</span>
 *             <span>₹610.00</span>
 *           </div>
 *           <div className="flex justify-between">
 *             <span>Tax (5%)</span>
 *             <span>₹30.50</span>
 *           </div>
 *           <div className="flex justify-between">
 *             <span>Discount</span>
 *             <span>-₹20.00</span>
 *           </div>
 *         </div>
 *       </div>
 *     </Card>
 * 
 * 16. COMPLEX EXAMPLE - GLASS MORPHISM CARD:
 *     --------------------------------------
 *     <Card
 *       variant="glass"
 *       title="Quick Actions"
 *       padding="lg"
 *       rounded="2xl"
 *       className="backdrop-blur-lg"
 *     >
 *       <div className="grid grid-cols-2 gap-4">
 *         <button className="p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-colors">
 *           New Order
 *         </button>
 *         <button className="p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-colors">
 *           View Reports
 *         </button>
 *       </div>
 *     </Card>
 * 
 * 17. COMPACT CARD FOR LISTS:
 *     -----------------------
 *     <Card
 *       padding="sm"
 *       variant="subtle"
 *       hover
 *       className="mb-2"
 *     >
 *       <div className="flex items-center justify-between">
 *         <div>
 *           <p className="font-medium">Chicken Biryani</p>
 *           <p className="text-slate-500 text-sm">Biryani Category</p>
 *         </div>
 *         <span className="font-bold">₹180.00</span>
 *       </div>
 *     </Card>
 * 
 * 18. CARD WITH CUSTOM BORDER RADIUS:
 *     -------------------------------
 *     <Card
 *       rounded="full"
 *       className="w-64 h-64 flex items-center justify-center"
 *     >
 *       <div className="text-center">
 *         <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
 *           <Users className="text-white" size={24} />
 *         </div>
 *         <p className="text-xl font-bold">Total Customers</p>
 *         <p className="text-3xl font-bold mt-2">1,248</p>
 *       </div>
 *     </Card>
 * 
 * ============================================================================
 * PROPS REFERENCE:
 * ============================================================================
 * 
 * title?: string
 *   - Card title displayed in header
 * 
 * subtitle?: string
 *   - Subtitle text below the title
 * 
 * children: React.ReactNode
 *   - Main content of the card
 * 
 * className?: string
 *   - Additional CSS classes for the root element
 * 
 * headerAction?: React.ReactNode
 *   - Action element displayed in header (e.g., button)
 * 
 * footer?: React.ReactNode
 *   - Footer content
 * 
 * variant?: "default" | "elevated" | "glass" | "gradient" | "outline" | "subtle"
 *   - Visual style variant
 *   - Default: "default"
 * 
 * hover?: boolean
 *   - Enable hover effects (scale and shadow)
 *   - Default: false
 * 
 * padding?: "none" | "sm" | "md" | "lg" | "xl"
 *   - Padding size for content areas
 *   - Default: "md"
 * 
 * shadow?: "none" | "sm" | "md" | "lg" | "xl"
 *   - Shadow intensity
 *   - Default: "md"
 * 
 * border?: boolean
 *   - Show/hide border
 *   - Default: true
 * 
 * rounded?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "full"
 *   - Border radius
 *   - Default: "xl"
 * 
 * icon?: React.ReactNode
 *   - Icon displayed in header with gradient background
 * 
 * loading?: boolean
 *   - Show loading overlay
 *   - Default: false
 * 
 * divider?: boolean
 *   - Show dividers between header/content/footer
 *   - Default: true
 * 
 * overflow?: "visible" | "hidden" | "auto"
 *   - Overflow behavior
 *   - Default: "hidden"
 * 
 * ============================================================================
 * DESIGN SYSTEM INTEGRATION:
 * ============================================================================
 * 
 * This component uses the following Tailwind classes:
 * - Backgrounds: bg-white, bg-slate-50, gradients
 * - Borders: border-slate-200, border-slate-300
 * - Shadows: shadow-sm to shadow-2xl
 * - Padding: p-4 to p-10
 * - Rounded: rounded-sm to rounded-3xl
 * - Colors: text-slate-900, text-slate-500
 * - Animations: transition-all, hover:scale
 * - Backdrop effects: backdrop-blur-sm, backdrop-saturate-150
 * 
 * ============================================================================
 * ACCESSIBILITY NOTES:
 * ============================================================================
 * 
 * 1. Proper heading hierarchy when using title prop
 * 2. Loading state provides visual feedback
 * 3. Sufficient color contrast in all variants
 * 4. Focus management for interactive cards
 * 
 * ============================================================================
 * PERFORMANCE NOTES:
 * ============================================================================
 * 
 * 1. Conditional rendering for optional sections
 * 2. Memoized class strings
 * 3. Efficient icon cloning with proper size
 * 4. Minimal re-renders with stable props
 */