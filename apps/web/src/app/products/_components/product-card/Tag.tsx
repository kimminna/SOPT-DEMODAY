import { SOPTTag } from "@repo/sds";
import type { SOPTTagProps } from "@repo/sds";

export const Tag = ({ children, className, ...rest }: SOPTTagProps) => {
  return (
    <SOPTTag
      className={`rounded-full px-2.5 py-[3px] text-[12px] font-normal leading-[1.5] tracking-[-0.02em] bg-(--sds-color-web-gray700) text-(--sds-color-web-mint) ${className ?? ""}`}
      {...rest}
    >
      {children}
    </SOPTTag>
  );
};
