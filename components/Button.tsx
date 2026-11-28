import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:cursor-not-allowed select-none";

    const variants = {
      primary:
        "bg-[#171A19] text-white hover:bg-[#2A2E2C] active:bg-[#111312] shadow-sm",
      secondary:
        "bg-[#718F7D] text-white hover:bg-[#5D7A68] active:bg-[#4E6758] shadow-sm",
      outline:
        "border border-border bg-white text-[#171A19] hover:bg-surface hover:border-[#CCD3CB] active:bg-[#E2E6E1]",
      ghost:
        "text-muted-dark hover:text-foreground hover:bg-black/5 active:bg-black/10",
      danger:
        "bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs rounded-subtle gap-1.5",
      md: "h-10 px-4 text-sm rounded-subtle gap-2",
      lg: "h-12 px-6 text-base rounded-card gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-0.5 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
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
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
