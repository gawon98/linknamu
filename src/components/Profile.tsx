type ProfileProps = { name: string; bio: string; avatar: string };

export default function Profile({ name, bio, avatar }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatar}
        alt={`${name} 프로필 사진`}
        width={150}
        height={150}
        className="h-[150px] w-[150px] rounded-full object-cover shadow-[0_18px_36px_-12px_rgba(154,88,52,0.45),0_4px_10px_-4px_rgba(154,88,52,0.25)] ring-4 ring-white/90 dark:shadow-[0_18px_36px_-12px_rgba(0,0,0,0.7)] dark:ring-white/15"
      />
      <h1 className="mt-7 text-[1.625rem] font-bold leading-tight tracking-tight">{name}</h1>
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-300">{bio}</p>
    </header>
  );
}
