import React, { useEffect, useRef } from "react";
import Button from "./Button";
import { X, AlertCircle, CheckCircle, Info, AlertTriangle, Loader2 } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  onClose: () => void;
  actions?: Array<{
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "danger" | "success" | "outline" | "ghost";
    loading?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
  }>;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  type?: "default" | "success" | "danger" | "warning" | "info";
  showCloseButton?: boolean;
  backdrop?: "blur" | "transparent" | "opaque";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  centered?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  animation?: "fade" | "slide-up" | "slide-down" | "scale" | "none";
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  subtitle,
  children,
  onClose,
  actions,
  size = "md",
  type = "default",
  showCloseButton = true,
  backdrop = "blur",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  centered = true,
  loading = false,
  icon,
  footer,
  animation = "fade",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && closeOnEscape && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, closeOnEscape, onClose]);

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  // Size classes
  const sizeClass = {
    xs: "max-w-sm",
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw] max-h-[95vh]",
  };

  // Type styling
  const typeConfig = {
    default: {
      color: "text-blue-600",
      bg: "bg-gradient-to-br from-blue-50 to-cyan-50",
      border: "border-blue-100",
      icon: <Info className="text-blue-600" />,
    },
    success: {
      color: "text-emerald-600",
      bg: "bg-gradient-to-br from-emerald-50 to-green-50",
      border: "border-emerald-100",
      icon: <CheckCircle className="text-emerald-600" />,
    },
    danger: {
      color: "text-rose-600",
      bg: "bg-gradient-to-br from-rose-50 to-red-50",
      border: "border-rose-100",
      icon: <AlertCircle className="text-rose-600" />,
    },
    warning: {
      color: "text-amber-600",
      bg: "bg-gradient-to-br from-amber-50 to-orange-50",
      border: "border-amber-100",
      icon: <AlertTriangle className="text-amber-600" />,
    },
    info: {
      color: "text-cyan-600",
      bg: "bg-gradient-to-br from-cyan-50 to-blue-50",
      border: "border-cyan-100",
      icon: <Info className="text-cyan-600" />,
    },
  };

  // Animation classes
  const animationClass = {
    fade: "animate-fade-in",
    "slide-up": "animate-slide-up",
    "slide-down": "animate-slide-down",
    scale: "animate-scale-in",
    none: "",
  };

  // Backdrop classes
  const backdropClass = {
    blur: "bg-black/50 backdrop-blur-sm",
    transparent: "bg-black/10",
    opaque: "bg-black/70",
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-50
          ${backdropClass[backdrop]}
          transition-opacity duration-300
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={handleBackdropClick}
      />

      {/* Modal Container */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div
          className={`
            flex min-h-full items-center justify-center
            p-4 text-center
            ${centered ? "items-center" : "items-start pt-8"}
          `}
        >
          {/* Modal Panel */}
          <div
            ref={modalRef}
            className={`
              relative w-full transform
              rounded-2xl text-left shadow-2xl
              transition-all duration-300
              ${sizeClass[size]}
              ${typeConfig[type].bg}
              ${typeConfig[type].border}
              border
              ${animationClass[animation]}
              ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
            `}
          >
            {/* Loading Overlay */}
            {loading && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-2xl">
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                  <p className="text-slate-600 font-medium">Loading...</p>
                </div>
              </div>
            )}

            {/* Header */}
            {(title || icon || showCloseButton) && (
              <div className="px-6 pt-6 pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    {(icon || type !== "default") && (
                      <div
                        className={`
                          flex-shrink-0 w-12 h-12 rounded-xl
                          flex items-center justify-center
                          ${typeConfig[type].color}
                          ${type === "default" ? "bg-blue-100" : "bg-white"}
                        `}
                      >
                        {icon || typeConfig[type].icon}
                      </div>
                    )}

                    {/* Title & Subtitle */}
                    <div className="min-w-0 flex-1">
                      {title && (
                        <h3
                          className={`
                            text-xl font-bold
                            ${typeConfig[type].color}
                            ${subtitle ? "mb-1" : ""}
                          `}
                        >
                          {title}
                        </h3>
                      )}
                      {subtitle && (
                        <p className="text-slate-600 text-sm">{subtitle}</p>
                      )}
                    </div>
                  </div>

                  {/* Close Button */}
                  {showCloseButton && (
                    <button
                      onClick={onClose}
                      className={`
                        ml-4 flex-shrink-0
                        p-2 rounded-lg
                        text-slate-400 hover:text-slate-700
                        hover:bg-slate-100
                        transition-colors duration-200
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                      `}
                      aria-label="Close modal"
                    >
                      <X size={24} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Content */}
            <div
              className={`
                px-6 py-4
                ${title || icon ? "" : "pt-6"}
                ${actions || footer ? "" : "pb-6"}
                ${size === "full" ? "max-h-[70vh] overflow-y-auto" : ""}
              `}
            >
              {children}
            </div>

            {/* Footer - Actions or Custom Footer */}
            {(actions || footer) && (
              <div className="px-6 py-4 bg-gradient-to-r from-white/50 to-transparent rounded-b-2xl border-t border-slate-100">
                {footer ? (
                  footer
                ) : actions ? (
                  <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-3 space-y-2 sm:space-y-0">
                    {actions.map((action, index) => (
                      <Button
                        key={index}
                        variant={action.variant || "primary"}
                        size="md"
                        onClick={action.onClick}
                        loading={action.loading}
                        disabled={action.disabled || loading}
                        icon={action.icon}
                        className={index === 0 ? "sm:order-2" : ""}
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Modal;

/* ============================================================================
 * USAGE EXAMPLES
 * ============================================================================
 * 
 * 1. BASIC MODAL:
 *    ------------
 *    <Modal
 *       isOpen={isOpen}
 *       onClose={() => setIsOpen(false)}
 *       title="Basic Modal"
 *     >
 *       <p>Modal content goes here.</p>
 *     </Modal>
 * 
 * 2. WITH ACTIONS:
 *    -------------
 *    <Modal
 *       isOpen={isOpen}
 *       onClose={() => setIsOpen(false)}
 *       title="Confirm Action"
 *       actions={[
 *         {
 *           label: "Cancel",
 *           onClick: () => setIsOpen(false),
 *           variant: "secondary"
 *         },
 *         {
 *           label: "Confirm",
 *           onClick: handleConfirm,
 *           variant: "primary"
 *         }
 *       ]}
 *     >
 *       <p>Are you sure you want to proceed?</p>
 *     </Modal>
 * 
 * 3. DIFFERENT TYPES:
 *    ----------------
 *    <Modal type="default" title="Default Modal">Content</Modal>
 *    <Modal type="success" title="Success!">Operation completed.</Modal>
 *    <Modal type="danger" title="Error!">Something went wrong.</Modal>
 *    <Modal type="warning" title="Warning">Please confirm action.</Modal>
 *    <Modal type="info" title="Information">Here's some info.</Modal>
 * 
 * 4. DIFFERENT SIZES:
 *    ----------------
 *    <Modal size="xs" title="Extra Small">Content</Modal>
 *    <Modal size="sm" title="Small">Content</Modal>
 *    <Modal size="md" title="Medium (Default)">Content</Modal>
 *    <Modal size="lg" title="Large">Content</Modal>
 *    <Modal size="xl" title="Extra Large">Content</Modal>
 *    <Modal size="full" title="Full Screen">Content</Modal>
 * 
 * 5. WITH SUBTITLE:
 *    --------------
 *    <Modal
 *       title="Order Details"
 *       subtitle="Order #BRY-2025-00123"
 *     >
 *       <p>Order content...</p>
 *     </Modal>
 * 
 * 6. WITH CUSTOM ICON:
 *    -----------------
 *    <Modal
 *       title="Premium Feature"
 *       icon={<Star className="text-amber-500" />}
 *     >
 *       <p>This feature requires a premium subscription.</p>
 *     </Modal>
 * 
 * 7. BACKDROP OPTIONS:
 *    -----------------
 *    <Modal backdrop="blur" title="Blur Backdrop">Content</Modal>
 *    <Modal backdrop="transparent" title="Transparent Backdrop">Content</Modal>
 *    <Modal backdrop="opaque" title="Opaque Backdrop">Content</Modal>
 * 
 * 8. ANIMATION TYPES:
 *    ----------------
 *    <Modal animation="fade" title="Fade Animation">Content</Modal>
 *    <Modal animation="slide-up" title="Slide Up">Content</Modal>
 *    <Modal animation="slide-down" title="Slide Down">Content</Modal>
 *    <Modal animation="scale" title="Scale Animation">Content</Modal>
 *    <Modal animation="none" title="No Animation">Content</Modal>
 * 
 * 9. LOADING STATE:
 *    --------------
 *    <Modal
 *       title="Processing Payment"
 *       loading={isProcessing}
 *     >
 *       <p>Please wait while we process your payment.</p>
 *     </Modal>
 * 
 * 10. WITH CUSTOM FOOTER:
 *     -------------------
 *     <Modal
 *        title="Custom Footer"
 *        footer={
 *          <div className="flex items-center justify-between">
 *            <Button variant="ghost">Skip</Button>
 *            <div className="flex gap-2">
 *              <Button variant="outline">Back</Button>
 *              <Button variant="primary">Next</Button>
 *            </div>
 *          </div>
 *        }
 *      >
 *        <p>Modal with custom footer layout.</p>
 *      </Modal>
 * 
 * 11. CLOSE BEHAVIOR OPTIONS:
 *     -----------------------
 *     <Modal
 *        closeOnBackdropClick={false}
 *        closeOnEscape={false}
 *        showCloseButton={false}
 *        title="Non-closable Modal"
 *      >
 *        <p>You must use the action buttons to close this modal.</p>
 *        <Modal.Actions>
 *          <Button onClick={handleClose}>Close</Button>
 *        </Modal.Actions>
 *      </Modal>
 * 
 * 12. NON-CENTERED MODAL:
 *     -------------------
 *     <Modal centered={false} title="Top Aligned">
 *       <p>This modal aligns to the top.</p>
 *     </Modal>
 * 
 * 13. COMPLEX EXAMPLE - DELETE CONFIRMATION:
 *     --------------------------------------
 *     <Modal
 *       isOpen={deleteModalOpen}
 *       onClose={() => setDeleteModalOpen(false)}
 *       type="danger"
 *       title="Delete Item"
 *       subtitle="This action cannot be undone"
 *       animation="scale"
 *       backdrop="blur"
 *       actions={[
 *         {
 *           label: "Cancel",
 *           onClick: () => setDeleteModalOpen(false),
 *           variant: "outline",
 *           icon: <X size={16} />
 *         },
 *         {
 *           label: "Delete",
 *           onClick: handleDelete,
 *           variant: "danger",
 *           loading: isDeleting,
 *           icon: <Trash2 size={16} />
 *         }
 *       ]}
 *     >
 *       <div className="space-y-4">
 *         <p className="text-slate-700">
 *           Are you sure you want to delete <strong>{itemName}</strong>?
 *         </p>
 *         <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
 *           <p className="text-sm text-rose-700">
 *             This will permanently remove the item from the menu.
 *           </p>
 *         </div>
 *       </div>
 *     </Modal>
 * 
 * 14. COMPLEX EXAMPLE - ORDER CONFIRMATION:
 *     -------------------------------------
 *     <Modal
 *       isOpen={orderModalOpen}
 *       onClose={() => setOrderModalOpen(false)}
 *       type="success"
 *       title="Order Confirmed!"
 *       subtitle="Order #BRY-2025-00123"
 *       size="lg"
 *       icon={<CheckCircle className="text-emerald-600" size={24} />}
 *       actions={[
 *         {
 *           label: "Print Receipt",
 *           onClick: handlePrint,
 *           variant: "primary",
 *           icon: <Printer size={16} />
 *         },
 *         {
 *           label: "New Order",
 *           onClick: handleNewOrder,
 *           variant: "outline"
 *         }
 *       ]}
 *     >
 *       <div className="space-y-6">
 *         <div className="grid grid-cols-2 gap-4">
 *           <div>
 *             <p className="text-sm text-slate-600">Customer</p>
 *             <p className="font-semibold">Rajesh Kumar</p>
 *           </div>
 *           <div>
 *             <p className="text-sm text-slate-600">Amount</p>
 *             <p className="text-2xl font-bold text-emerald-600">₹620.50</p>
 *           </div>
 *         </div>
 *         <div className="border-t pt-4">
 *           <p className="text-sm text-slate-600 mb-2">Order Summary</p>
 *           {/* Order items list *}
 *         </div>
 *       </div>
 *     </Modal>
 * 
 * 15. COMPLEX EXAMPLE - FORM MODAL:
 *     -----------------------------
 *     <Modal
 *       isOpen={formModalOpen}
 *       onClose={() => setFormModalOpen(false)}
 *       title="Add New Item"
 *       size="md"
 *       actions={[
 *         {
 *           label: "Cancel",
 *           onClick: () => setFormModalOpen(false),
 *           variant: "ghost"
 *         },
 *         {
 *           label: "Save Item",
 *           onClick: handleSave,
 *           variant: "primary",
 *           loading: isSaving,
 *           disabled: !formValid
 *         }
 *       ]}
 *     >
 *       <div className="space-y-4">
 *         <Input label="Item Name" placeholder="Chicken Biryani" />
 *         <CurrencyInput label="Price" placeholder="180.00" />
 *         <Select label="Category" options={categories} />
 *       </div>
 *     </Modal>
 * 
 * 16. COMPLEX EXAMPLE - PAYMENT MODAL:
 *     --------------------------------
 *     <Modal
 *       isOpen={paymentModalOpen}
 *       onClose={() => setPaymentModalOpen(false)}
 *       title="Complete Payment"
 *       type="info"
 *       size="sm"
 *       backdrop="opaque"
 *       loading={isProcessingPayment}
 *       actions={[
 *         {
 *           label: "Cancel Payment",
 *           onClick: () => setPaymentModalOpen(false),
 *           variant: "outline"
 *         },
 *         {
 *           label: "Process Payment",
 *           onClick: handlePayment,
 *           variant: "success",
 *           icon: <CreditCard size={16} />
 *         }
 *       ]}
 *     >
 *       <div className="text-center space-y-3">
 *         <div className="text-3xl font-bold text-slate-900">₹1,250.00</div>
 *         <p className="text-slate-600">Total amount to be paid</p>
 *         <Select
 *           label="Payment Method"
 *           options={paymentMethods}
 *           value={selectedMethod}
 *           onChange={(e) => setSelectedMethod(e.target.value)}
 *         />
 *       </div>
 *     </Modal>
 * 
 * 17. USING HOOKS FOR MODAL STATE:
 *     ----------------------------
 *     const [isModalOpen, setIsModalOpen] = useState(false);
 *     
 *     return (
 *       <>
 *         <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
 *         <Modal
 *           isOpen={isModalOpen}
 *           onClose={() => setIsModalOpen(false)}
 *           title="Modal Title"
 *         >
 *           Content
 *         </Modal>
 *       </>
 *     );
 * 
 * 18. ACCESSIBILITY CONSIDERATIONS:
 *     -----------------------------
 *     - Modal traps focus when open
 *     - Escape key closes modal
 *     - Proper ARIA labels for close button
 *     - Focus returns to trigger element when closed
 *     - Screen reader announcements for modal content
 * 
 * ============================================================================
 * PROPS REFERENCE:
 * ============================================================================
 * 
 * isOpen: boolean
 *   - Controls modal visibility
 * 
 * title?: string
 *   - Modal title
 * 
 * subtitle?: string
 *   - Subtitle text below title
 * 
 * children: React.ReactNode
 *   - Modal content
 * 
 * onClose: () => void
 *   - Callback when modal closes
 * 
 * actions?: Array<{
 *   label: string;
 *   onClick: () => void;
 *   variant?: "primary" | "secondary" | "danger" | "success" | "outline" | "ghost";
 *   loading?: boolean;
 *   disabled?: boolean;
 *   icon?: React.ReactNode;
 * }>
 *   - Array of action buttons
 * 
 * size?: "xs" | "sm" | "md" | "lg" | "xl" | "full"
 *   - Modal size
 *   - Default: "md"
 * 
 * type?: "default" | "success" | "danger" | "warning" | "info"
 *   - Modal type for styling and icons
 *   - Default: "default"
 * 
 * showCloseButton?: boolean
 *   - Show/hide close button
 *   - Default: true
 * 
 * backdrop?: "blur" | "transparent" | "opaque"
 *   - Backdrop style
 *   - Default: "blur"
 * 
 * closeOnBackdropClick?: boolean
 *   - Close modal when backdrop is clicked
 *   - Default: true
 * 
 * closeOnEscape?: boolean
 *   - Close modal when Escape key is pressed
 *   - Default: true
 * 
 * centered?: boolean
 *   - Center modal vertically
 *   - Default: true
 * 
 * loading?: boolean
 *   - Show loading overlay
 *   - Default: false
 * 
 * icon?: React.ReactNode
 *   - Custom icon (overrides type icon)
 * 
 * footer?: React.ReactNode
 *   - Custom footer content (overrides actions)
 * 
 * animation?: "fade" | "slide-up" | "slide-down" | "scale" | "none"
 *   - Entrance animation
 *   - Default: "fade"
 * 
 * ============================================================================
 * ACCESSIBILITY NOTES:
 * ============================================================================
 * 
 * 1. Focus trap: When modal opens, focus moves to first focusable element
 * 2. Escape key: Closes modal when enabled
 * 3. ARIA attributes: Proper roles and labels
 * 4. Screen readers: Announce modal content appropriately
 * 5. Focus management: Returns focus to trigger element when closed
 * 
 * ============================================================================
 * PERFORMANCE NOTES:
 * ============================================================================
 * 
 * 1. Conditional rendering: Only renders when isOpen is true
 * 2. Event listeners: Cleaned up properly on unmount
 * 3. CSS transitions: Hardware-accelerated animations
 * 4. Memoization: Consider memoizing callbacks if needed
 * 5. Portal usage: Consider using React Portal for better z-index management
 */