"use client";

import { ShareButton } from "@/components/share/ShareButton";

export interface ShareActionProps {
  title: string;
}

export const ShareAction = ({ title }: ShareActionProps) => {
  const onShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // 사용자가 공유를 취소한 경우 등은 무시한다.
    }
  };

  return <ShareButton onClick={onShare} />;
};
