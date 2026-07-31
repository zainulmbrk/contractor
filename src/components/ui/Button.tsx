import { ButtonHTMLAttributes, forwardRef } from "react";

// Define strict types for variants and sizes
type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading,
      className = "",
      disabled,
      ...props
    },
    ref,
  ) => {
    // Base utility classes for layout, transition, and focus states
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    // Variant mapping
    const variants: Record<ButtonVariant, string> = {
      primary:
        "bg-primary-dark text-white hover:bg-primary focus:ring-primary-dark",
      secondary:
        "bg-accent text-gray-900 hover:bg-accent-hover focus:ring-accent",
      outline:
        "border border-primary bg-transparent text-primary hover:bg-gray-50 focus:ring-primary",
      ghost: "bg-transparent text-primary hover:bg-surface focus:ring-surface",
    };

    // Size mapping
    const sizes: Record<ButtonSize, string> = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-5 py-2.5 text-lg",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} cursor-pointer`}
        {...props}
      >
        {isLoading ? (
          <>
            {/* SVG Loading Spinner */}
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
