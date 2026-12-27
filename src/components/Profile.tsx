type ProfileProps = { name: string; bio: string; avatar: string };

export default function Profile({ name, bio, avatar }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatar}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        className="h-40 w-40 rounded-full object-cover ring-4 ring-white dark:ring-stone-800"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
