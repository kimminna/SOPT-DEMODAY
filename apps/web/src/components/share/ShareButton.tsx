import Image from "next/image";
import icShare from "@repo/sds/assets/icons/ic-share.svg";
import icShareDark from "@repo/sds/assets/icons/ic-share-dark.svg";
import { Button } from "../button/Button";
import type { ButtonProps } from "../button/Button";

export interface ShareButtonProps
  extends Omit<ButtonProps, "variant" | "leftIcon" | "rightIcon" | "children"> {
  label?: string;
}

const HOVER_SWAP =
  "hover:bg-(--sds-color-web-mint) hover:text-(--sds-color-web-black) focus-visible:bg-(--sds-color-web-mint) focus-visible:text-(--sds-color-web-black)";

export const ShareButton = ({ label = "공유하기", className, ...rest }: ShareButtonProps) => {
  return (
    <Button
      variant="secondary"
      className={`${HOVER_SWAP} ${className ?? ""}`}
      rightIcon={
        <span className="relative block size-5 shrink-0" aria-hidden>
          <Image
            src={icShare}
            alt=""
            width={20}
            height={20}
            className="absolute inset-0 transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0"
          />
          <Image
            src={icShareDark}
            alt=""
            width={20}
            height={20}
            className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        </span>
      }
      {...rest}
    >
      {label}
    </Button>
  );
};
