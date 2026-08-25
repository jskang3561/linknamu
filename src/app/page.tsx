import { ProfileHeader } from "@/components/ProfileHeader";
import { LinkList } from "@/components/LinkList";
import { DarkModeToggle } from "@/components/DarkModeToggle";
import type { LinkItem, Profile } from "@/types/link";

// TODO: 실제 프로필/링크 데이터로 교체 예정
const profile: Profile = {
  name: "강강강",
  bio: "아 회사가기 싫다",
  avatarUrl: "/avatar-placeholder.svg",
};

const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="relative w-full max-w-sm rounded-3xl border border-black/10 dark:border-white/15 p-8">
        <div className="absolute right-5 top-5">
          <DarkModeToggle />
        </div>
        <div className="flex flex-col items-center gap-8">
          <ProfileHeader profile={profile} />
          <LinkList links={links} />
        </div>
      </div>
    </main>
  );
}
