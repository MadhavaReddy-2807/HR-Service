import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  hoverEffect = false,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "bg-white border border-border rounded-card p-6 shadow-subtle",
        hoverEffect &&
          "transition-all duration-200 hover:border-[#CCD3CB] hover:shadow-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
