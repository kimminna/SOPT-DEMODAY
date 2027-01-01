import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";

export interface SOPTTagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export const SOPTTag = forwardRef<HTMLSpanElement, SOPTTagProps>(
  ({ children, className, ...rest }, ref) => (
    <span
      ref={ref}
      className={`inline-flex items-center whitespace-nowrap ${className ?? ""}`}
      {...rest}
    >
      {children}
    </span>
  ),
);

SOPTTag.displayName = "SOPTTag";
