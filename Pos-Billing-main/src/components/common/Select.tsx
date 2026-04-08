import React, { useState } from "react";
import { ChevronDown, ChevronUp, Check, Search } from "lucide-react";

interface SelectOption {
  value: string | number;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
  searchable?: boolean;
  value?: string | number;
  onChange?: (value: string | number) => void;
  selectSize?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  variant?: "default" | "filled" | "outlined" | "ghost";
  icon?: React.ReactNode;
  clearable?: boolean;
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  ({
    label,
    error,
    helperText,
    options,
    placeholder = "Select an option",
    searchable = false,
    value,
    onChange,
    selectSize = "md",
    fullWidth = false,
    variant = "default",
    icon,
    clearable = false,
    disabled,
    className = "",
  }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const sizeClass = {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-2.5 text-base",
      lg: "px-5 py-3 text-lg",
    };

    const variantClass = {
      default: `bg-white border-2 ${error ? "border-rose-300" : "border-slate-300"} hover:border-slate-400`,
      filled: `bg-slate-50 border-2 border-transparent hover:bg-slate-100`,
      outlined: `bg-transparent border-2 ${error ? "border-rose-300" : "border-slate-300"}`,
      ghost: `bg-transparent border-0 border-b-2 ${error ? "border-rose-300" : "border-slate-300"} rounded-none px-0`,
    };

    const selectedOption = options.find(opt => opt.value === value);
    const filteredOptions = searchable 
      ? options.filter(opt => 
          opt.label.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : options;

    const handleSelect = (option: SelectOption) => {
      if (!option.disabled) {
        onChange?.(option.value);
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange?.("");
    };

    return (
      <div 
        ref={ref}
        className={`relative ${fullWidth ? 'w-full' : ''} ${className}`}
      >
        {label && (
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            {label}
          </label>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => !disabled && setIsOpen(!isOpen)}
            disabled={disabled}
            className={`
              w-full text-left flex items-center justify-between
              ${sizeClass[selectSize]}
              ${variantClass[variant]}
              ${disabled ? 'opacity-50 cursor-not-allowed bg-slate-100' : 'cursor-pointer'}
              rounded-xl
              transition-all duration-200
              ${isOpen ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
              ${error ? 'border-rose-500' : ''}
            `}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              {icon && (
                <span className="text-slate-400 flex-shrink-0">
                  {icon}
                </span>
              )}
              <span className={`truncate ${selectedOption ? 'text-slate-900' : 'text-slate-400'}`}>
                {selectedOption?.label || placeholder}
              </span>
            </div>
            
            <div className="flex items-center gap-2 flex-shrink-0">
              {clearable && value && !disabled && (
                <button
                  onClick={handleClear}
                  className="p-1 hover:bg-slate-100 rounded-md"
                >
                  <span className="text-slate-400 hover:text-slate-600">×</span>
                </button>
              )}
              <span className="text-slate-400">
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </div>
          </button>

          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsOpen(false)}
              />
              <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl border border-slate-200 z-50 animate-slide-down max-h-80 overflow-y-auto">
                {searchable && (
                  <div className="sticky top-0 p-3 border-b border-slate-200 bg-white">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search options..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                      />
                    </div>
                  </div>
                )}

                <div className="py-2">
                  {filteredOptions.length === 0 ? (
                    <div className="px-4 py-8 text-center text-slate-500">
                      No options found
                    </div>
                  ) : (
                    filteredOptions.map((option) => (
                      <button
                        key={String(option.value)}
                        onClick={() => handleSelect(option)}
                        disabled={option.disabled}
                        className={`
                          w-full flex items-center justify-between px-4 py-3
                          text-left transition-colors
                          ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 cursor-pointer'}
                          ${option.value === value ? 'bg-blue-50 text-blue-600' : 'text-slate-700'}
                        `}
                      >
                        <div className="flex items-center gap-3">
                          {option.icon && (
                            <span className="text-slate-400">
                              {option.icon}
                            </span>
                          )}
                          <span>{option.label}</span>
                          {option.disabled && (
                            <span className="text-xs text-slate-400">(Disabled)</span>
                          )}
                        </div>
                        {option.value === value && (
                          <Check size={18} className="text-blue-500" />
                        )}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {(error || helperText) && (
          <div className="mt-2">
            {error ? (
              <p className="text-rose-600 text-sm flex items-center gap-1">
                <span>⚠</span> {error}
              </p>
            ) : (
              <p className="text-slate-500 text-sm">{helperText}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;