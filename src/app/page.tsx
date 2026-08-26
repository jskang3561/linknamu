import { ProfileHeader } from "@/components/ProfileHeader";
import { LinkList } from "@/components/LinkList";
import { DarkModeToggle } from "@/components/DarkModeToggle";
import type { LinkItem, Profile } from "@/types/link";

// TODO: 실제 프로필/링크 데이터로 교체 예정
const profile: Profile = {
  name: "가나다라",
  bio: "플스택 개발자 | 요즘에는 AI개발에 관심이 많아요",
  avatarEmoji: "🧑‍💻",
};

const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://www.naver.com/" },
  { id: "blog", title: "📚 블로그", url: "https://www.naver.com/" },
  { id: "email", title: "📮 이메일", url: "https://www.naver.com/" },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-[#FFF8EE] via-[#FFEBDA] to-[#FFDCC2] px-6 py-16 dark:from-[#1B1613] dark:via-[#221A16] dark:to-[#2A1F19] sm:px-10">
      <div className="absolute right-5 top-5 sm:right-8 sm:top-8">
        <DarkModeToggle />
      </div>
      <div className="flex w-full max-w-sm flex-col items-center gap-10">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
      </div>
    </main>
  );
}
