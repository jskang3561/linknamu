"use client";

import type { LinkItem } from "@/types/link";

export function LinkCard({
  link,
  clickCount,
  onClick,
}: {
  link: LinkItem;
  clickCount: number;
  onClick: () => void;
}) {
  const handleClick = () => {
    onClick();
    // 페이지 이동을 막지 않도록 keepalive 옵션으로 비동기 전송합니다.
    fetch(`/api/links/${link.id}/click`, {
      method: "POST",
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex w-full items-center justify-between rounded-2xl border border-white/50 bg-white/40 px-5 py-4 font-medium text-foreground shadow-[0_4px_18px_-4px_rgba(194,120,72,0.18)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-[0_6px_22px_-4px_rgba(194,120,72,0.24)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_4px_18px_-4px_rgba(0,0,0,0.35)] dark:hover:bg-white/10"
    >
      <span className="flex-1 text-center">{link.title}</span>
      <span className="shrink-0 pl-2 text-xs font-normal text-foreground/50">
        {clickCount}회
      </span>
    </a>
  );
}
