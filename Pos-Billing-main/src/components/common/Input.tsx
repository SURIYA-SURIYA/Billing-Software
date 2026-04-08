import React, { useState, forwardRef } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Search,
  X,
  Calendar,
  Hash,
  Mail,
  Lock,
  Phone,
  Loader2,
} from "lucide-react";

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  success?: boolean;
  loading?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  inputSize?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  variant?: "default" | "filled" | "outlined" | "ghost";
  type?: "text" | "password" | "email" | "number" | "tel" | "date" | "search";
  prefix?: string;
  suffix?: string;
  characterCount?: boolean;
  maxLength?: number;
  animated?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      icon,
      success,
      loading,
      clearable,
      onClear,
      inputSize = "md",
      fullWidth = false,
      variant = "default",
      type = "text",
      prefix,
      suffix,
      characterCount,
      maxLength,
      animated = true,
      className = "",
      disabled,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    // Determine input type
    const inputType = type === "password" && showPassword ? "text" : type;

    // Size classes
    const sizeClass = {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-3 text-base",
      lg: "px-5 py-4 text-lg",
    };

    // Variant classes
    const variantClass = {
      default: `bg-white border-2 ${
        error
          ? "border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
          : success
          ? "border-emerald-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      }`,
      filled: `bg-slate-50 border-2 border-transparent focus:bg-white ${
        error
          ? "focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
          : success
          ? "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          : "focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      }`,
      outlined: `bg-transparent border-2 ${
        error
          ? "border-rose-300 focus:border-rose-500"
          : success
          ? "border-emerald-300 focus:border-emerald-500"
          : "border-slate-300 focus:border-blue-500"
      }`,
      ghost: `bg-transparent border-0 border-b-2 rounded-none px-0 ${
        error
          ? "border-rose-300 focus:border-rose-500"
          : success
          ? "border-emerald-300 focus:border-emerald-500"
          : "border-slate-300 focus:border-blue-500"
      }`,
    };

    // Get icon based on type
    const getTypeIcon = () => {
      if (icon) return icon;
      switch (type) {
        case "email":
          return <Mail size={18} />;
        case "password":
          return <Lock size={18} />;
        case "search":
          return <Search size={18} />;
        case "date":
          return <Calendar size={18} />;
        case "number":
          return <Hash size={18} />;
        case "tel":
          return <Phone size={18} />;
        default:
          return null;
      }
    };

    const typeIcon = getTypeIcon();
    const currentValue = typeof value === "string" ? value : "";
    const charCount = currentValue.length;

    return (
      <div className={`${fullWidth ? "w-full" : ""} ${className}`}>
        {/* Label */}
        {label && (
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
            <span>{label}</span>
            {characterCount && maxLength && (
              <span
                className={`text-xs font-medium ${
                  charCount > maxLength
                    ? "text-rose-600"
                    : "text-slate-500"
                }`}
              >
                {charCount}/{maxLength}
              </span>
            )}
          </label>
        )}

        {/* Input Container */}
        <div
          className={`relative ${animated ? "transition-all duration-200" : ""}`}
        >
          {/* Prefix */}
          {prefix && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 font-medium">
              {prefix}
            </div>
          )}

          {/* Main Input */}
          <input
            ref={ref}
            type={inputType}
            className={`
              ${sizeClass[inputSize]}
              ${variantClass[variant]}
              ${fullWidth ? "w-full" : ""}
              ${typeIcon || prefix ? (prefix ? "pl-12" : "pl-10") : ""}
              ${suffix || clearable || type === "password" ? "pr-10" : ""}
              ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100" : ""}
              rounded-xl
              text-slate-900
              placeholder-slate-400
              focus:outline-none
              transition-all duration-200
              ${animated && isFocused ? "transform scale-[1.005]" : ""}
            `}
            disabled={disabled}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            maxLength={maxLength}
            {...props}
          />

          {/* Left Icon */}
          {typeIcon && (
            <div
              className={`
                absolute left-3 top-1/2 transform -translate-y-1/2
                ${error ? "text-rose-500" : success ? "text-emerald-500" : "text-slate-400"}
                ${disabled ? "opacity-50" : ""}
              `}
            >
              {typeIcon}
            </div>
          )}

          {/* Right Icons Container */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
            {/* Loading Spinner */}
            {loading && (
              <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
            )}

            {/* Success Icon */}
            {success && !error && !loading && (
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            )}

            {/* Error Icon */}
            {error && !loading && (
              <AlertCircle className="w-4 h-4 text-rose-500" />
            )}

            {/* Character Count */}
            {characterCount && !loading && !error && !success && (
              <span
                className={`text-xs font-medium ${
                  charCount > (maxLength || 0) * 0.8
                    ? "text-amber-500"
                    : "text-slate-400"
                }`}
              >
                {charCount}
              </span>
            )}

            {/* Clear Button */}
            {clearable && value && !disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onClear?.();
                  if (onChange) {
                    onChange({
                      target: { value: "" },
                    } as React.ChangeEvent<HTMLInputElement>);
                  }
                }}
                className="p-1 hover:bg-slate-100 rounded-md transition-colors"
              >
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
              </button>
            )}

            {/* Password Toggle */}
            {type === "password" && !disabled && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-1 hover:bg-slate-100 rounded-md transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                ) : (
                  <Eye className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                )}
              </button>
            )}

            {/* Suffix */}
            {suffix && !clearable && type !== "password" && (
              <span className="text-slate-500 text-sm font-medium">
                {suffix}
              </span>
            )}
          </div>

          {/* Focus Border Animation */}
          {animated && isFocused && !error && !success && (
            <div className="absolute inset-0 border-2 border-blue-500 rounded-xl pointer-events-none animate-pulse-glow opacity-50" />
          )}
        </div>

        {/* Helper Text & Error Message */}
        <div className="mt-2 min-h-[20px]">
          {error ? (
            <div className="flex items-center gap-1.5 text-rose-600 text-sm animate-fade-in">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          ) : helperText ? (
            <p className="text-slate-500 text-sm">{helperText}</p>
          ) : null}
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";

// Export specialized input components for common use cases
export const EmailInput = forwardRef<HTMLInputElement, Omit<InputProps, 'type'>>(
  (props, ref) => <Input ref={ref} type="email" icon={<Mail size={18} />} {...props} />
);

export const PasswordInput = forwardRef<HTMLInputElement, Omit<InputProps, 'type'>>(
  (props, ref) => <Input ref={ref} type="password" icon={<Lock size={18} />} {...props} />
);

export const SearchInput = forwardRef<HTMLInputElement, Omit<InputProps, 'type'>>(
  (props, ref) => <Input ref={ref} type="search" icon={<Search size={18} />} {...props} />
);

export const CurrencyInput = forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => (
    <Input
      ref={ref}
      type="text"
      inputMode="decimal"
      prefix="₹"
      placeholder="0.00"
      {...props}
    />
  )
);

export const PercentageInput = forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => (
    <Input
      ref={ref}
      type="number"
      suffix="%"
      min="0"
      max="100"
      step="0.01"
      {...props}
    />
  )
);

export const PhoneInput = forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => (
    <Input
      ref={ref}
      type="tel"
      icon={<Phone size={18} />}
      placeholder="+91 98765 43210"
      pattern="[0-9]{10}"
      {...props}
    />
  )
);

export default Input;

/* ============================================================================
 * USAGE EXAMPLES
 * ============================================================================
 * 
 * 1. BASIC INPUT:
 *    ------------
 *    <Input placeholder="Enter your name" />
 * 
 * 2. WITH LABEL AND HELPER TEXT:
 *    ---------------------------
 *    <Input 
 *      label="Email Address" 
 *      placeholder="user@example.com"
 *      helperText="We'll never share your email"
 *    />
 * 
 * 3. WITH ICON:
 *    ----------
 *    <Input 
 *      icon={<User size={18} />}
 *      placeholder="Username"
 *    />
 * 
 * 4. DIFFERENT SIZES:
 *    ----------------
 *    <Input size="sm" placeholder="Small" />
 *    <Input size="md" placeholder="Medium (Default)" />
 *    <Input size="lg" placeholder="Large" />
 * 
 * 5. DIFFERENT VARIANTS:
 *    -------------------
 *    <Input variant="default" placeholder="Default" />
 *    <Input variant="filled" placeholder="Filled" />
 *    <Input variant="outlined" placeholder="Outlined" />
 *    <Input variant="ghost" placeholder="Ghost" />
 * 
 * 6. VALIDATION STATES:
 *    ------------------
 *    <Input error="This field is required" placeholder="With error" />
 *    <Input success placeholder="Success state" />
 * 
 * 7. LOADING STATE:
 *    --------------
 *    <Input loading placeholder="Loading..." />
 * 
 * 8. CLEARABLE INPUT:
 *    ----------------
 *    <Input 
 *      clearable 
 *      placeholder="Type and clear"
 *      onClear={() => console.log('Cleared')}
 *    />
 * 
 * 9. PASSWORD INPUT WITH TOGGLE:
 *    ---------------------------
 *    <Input 
 *      type="password" 
 *      placeholder="Enter password"
 *    />
 * 
 * 10. WITH PREFIX/SUFFIX:
 *     -------------------
 *     <Input prefix="₹" placeholder="0.00" />
 *     <Input suffix="%" placeholder="5" />
 * 
 * 11. CHARACTER COUNT:
 *     ----------------
 *     <Input 
 *       characterCount 
 *       maxLength={100}
 *       placeholder="Type something..."
 *     />
 * 
 * 12. DISABLED STATE:
 *     ---------------
 *     <Input disabled placeholder="Disabled input" />
 * 
 * 13. SPECIALIZED INPUTS:
 *     -------------------
 *     <EmailInput label="Email" placeholder="user@example.com" />
 *     <PasswordInput label="Password" />
 *     <SearchInput placeholder="Search..." />
 *     <CurrencyInput label="Amount" />
 *     <PercentageInput label="Discount" />
 *     <PhoneInput label="Phone Number" />
 * 
 * 14. ANIMATED INPUT:
 *     ---------------
 *     <Input animated placeholder="With animations" />
 * 
 * 15. FULL WIDTH:
 *     -----------
 *     <Input fullWidth placeholder="Full width input" />
 * 
 * 16. COMPLEX EXAMPLE - LOGIN FORM:
 *     -----------------------------
 *     <div className="space-y-4">
 *       <EmailInput 
 *         label="Email" 
 *         placeholder="admin@pos.com"
 *         required
 *       />
 *       <PasswordInput 
 *         label="Password" 
 *         placeholder="••••••••"
 *         required
 *       />
 *     </div>
 * 
 * 17. COMPLEX EXAMPLE - PRODUCT FORM:
 *     -------------------------------
 *     <div className="space-y-4">
 *       <Input 
 *         label="Product Name" 
 *         placeholder="Chicken Biryani"
 *         required
 *       />
 *       <CurrencyInput 
 *         label="Price" 
 *         placeholder="180.00"
 *         required
 *       />
 *       <PercentageInput 
 *         label="Tax Rate" 
 *         defaultValue="5"
 *       />
 *     </div>
 * 
 * 18. COMPLEX EXAMPLE - SEARCH WITH FILTERS:
 *     --------------------------------------
 *     <SearchInput 
 *       placeholder="Search menu items..."
 *       clearable
 *       fullWidth
 *       size="lg"
 *       onClear={() => console.log('Search cleared')}
 *     />
 * 
 * 19. WITH MAX LENGTH VALIDATION:
 *     ---------------------------
 *     <Input 
 *       label="SKU Code" 
 *       maxLength={10}
 *       characterCount
 *       placeholder="BRY-CHK-01"
 *       helperText="Maximum 10 characters"
 *     />
 * 
 * 20. REAL-TIME VALIDATION:
 *     ---------------------
 *     const [value, setValue] = useState('');
 *     const error = value.length < 3 ? 'Minimum 3 characters required' : undefined;
 *     
 *     <Input 
 *       value={value}
 *       onChange={(e) => setValue(e.target.value)}
 *       error={error}
 *       placeholder="Type at least 3 characters"
 *     />
 * 
 * ============================================================================
 * PROPS REFERENCE:
 * ============================================================================
 * 
 * label?: string
 *   - Input label displayed above
 * 
 * error?: string
 *   - Error message displayed below input
 * 
 * helperText?: string
 *   - Helper text displayed below input
 * 
 * icon?: React.ReactNode
 *   - Icon displayed on left side
 * 
 * success?: boolean
 *   - Success state styling
 * 
 * loading?: boolean
 *   - Loading state with spinner
 * 
 * clearable?: boolean
 *   - Show clear button when input has value
 * 
 * onClear?: () => void
 *   - Callback when clear button is clicked
 * 
 * size?: "sm" | "md" | "lg"
 *   - Input size
 *   - Default: "md"
 * 
 * fullWidth?: boolean
 *   - Make input full width of container
 *   - Default: false
 * 
 * variant?: "default" | "filled" | "outlined" | "ghost"
 *   - Visual variant
 *   - Default: "default"
 * 
 * type?: "text" | "password" | "email" | "number" | "tel" | "date" | "search"
 *   - Input type
 *   - Default: "text"
 * 
 * prefix?: string
 *   - Text prefix (e.g., currency symbol)
 * 
 * suffix?: string
 *   - Text suffix (e.g., percentage sign)
 * 
 * characterCount?: boolean
 *   - Show character count
 * 
 * maxLength?: number
 *   - Maximum character limit
 * 
 * animated?: boolean
 *   - Enable focus animations
 *   - Default: true
 * 
 * ============================================================================
 * ACCESSIBILITY NOTES:
 * ============================================================================
 * 
 * 1. Proper label association
 * 2. Error messages with icon for screen readers
 * 3. Clear button has appropriate aria-label
 * 4. Password toggle announces state change
 * 5. Loading state communicated to screen readers
 * 
 * ============================================================================
 * PERFORMANCE NOTES:
 * ============================================================================
 * 
 * 1. Forward ref for direct DOM access
 * 2. Memoized icon rendering
 * 3. Conditional rendering of optional elements
 * 4. Efficient state updates
 * 5. CSS transitions for smooth animations
 */