import { forwardRef } from "react";
import { SOPTButton } from "@repo/sds";
import type { SOPTButtonProps } from "@repo/sds";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "sm";

export interface ButtonProps extends SOPTButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-(--sds-color-web-mint) text-(--sds-color-web-black)",
  secondary: "bg-(--sds-color-web-gray700) text-(--sds-color-web-white)",
};

const SIZE: Record<ButtonSize, string> = {
  md: "gap-2 px-6 py-3 text-[16px]",
  sm: "gap-1.5 px-4 py-2 text-[14px]",
};

const BASE =
  "rounded-full font-semibold leading-[1.5] tracking-[-0.02em] whitespace-nowrap transition-colors focus-visible:[outline:2px_solid_var(--sds-color-web-mint)] focus-visible:[outline-offset:2px] disabled:opacity-60";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", fullWidth = false, className, ...rest }, ref) => (
    <SOPTButton
      ref={ref}
      className={`${BASE} ${VARIANT[variant]} ${SIZE[size]} ${fullWidth ? "w-full" : ""} ${className ?? ""}`}
      {...rest}
    />
  ),
);

Button.displayName = "Button";
