"use client";

import type { LinkItem } from "@/types/link";

export function LinkCard({ link }: { link: LinkItem }) {
  const handleClick = () => {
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
      className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-white/5 px-5 py-4 text-center font-medium text-foreground shadow-sm transition-colors hover:bg-black/5 dark:hover:bg-white/10"
    >
      {link.title}
    </a>
  );
}
