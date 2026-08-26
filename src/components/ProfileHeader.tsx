import type { Profile } from "@/types/link";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div
        className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-b from-white to-orange-50 text-5xl ring-1 ring-black/5 shadow-[0_10px_24px_-6px_rgba(194,120,72,0.35),inset_0_2px_3px_rgba(255,255,255,0.9)] dark:from-white/10 dark:to-white/[0.03] dark:ring-white/10 dark:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.06)]"
        aria-hidden
      >
        {profile.avatarEmoji}
      </div>
      <div className="flex flex-col items-center gap-1">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          {profile.name}
        </h1>
        <p className="text-sm text-foreground/60">{profile.bio}</p>
      </div>
    </div>
  );
}
