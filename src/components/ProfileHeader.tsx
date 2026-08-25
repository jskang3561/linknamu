import Image from "next/image";
import type { Profile } from "@/types/link";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <Image
        src={profile.avatarUrl}
        alt={`${profile.name} 프로필 사진`}
        width={96}
        height={96}
        className="rounded-full border border-black/10 dark:border-white/10"
        priority
      />
      <h1 className="text-xl font-bold text-foreground">{profile.name}</h1>
      <p className="text-sm text-foreground/70">{profile.bio}</p>
    </div>
  );
}
