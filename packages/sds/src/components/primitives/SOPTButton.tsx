import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface SOPTButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const SOPTButton = forwardRef<HTMLButtonElement, SOPTButtonProps>(
  (
    { isLoading = false, leftIcon, rightIcon, type = "button", disabled, className, children, ...rest },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        data-loading={isLoading || undefined}
        className={`group inline-flex cursor-pointer items-center justify-center disabled:cursor-not-allowed ${className ?? ""}`}
        {...rest}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </button>
    );
  },
);

SOPTButton.displayName = "SOPTButton";
