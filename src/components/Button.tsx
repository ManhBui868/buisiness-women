import * as React from "react";
import { cn } from "../lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          {
            "bg-violet-600 text-white hover:bg-violet-700 shadow-md hover:shadow-lg": variant === "primary",
            "bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-100": variant === "secondary",
            "border-2 border-slate-200 bg-white hover:border-violet-200 hover:bg-violet-50 text-slate-700": variant === "outline",
            "hover:bg-slate-100 text-slate-600": variant === "ghost",
            "h-11 px-5 py-2": size === "default",
            "h-9 rounded-lg px-3 text-sm": size === "sm",
            "h-14 rounded-2xl px-8 text-lg": size === "lg",
            "h-11 w-11": size === "icon",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
