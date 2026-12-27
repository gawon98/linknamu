import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 방문할 때마다 최신 클릭 수를 표시합니다.
export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="relative mx-auto w-full max-w-md px-7 pb-16 pt-20 sm:px-6 sm:pt-24">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <Profile {...profile} />
      <ul className="mt-12 flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard
              link={link}
              initialCount={counts ? (counts[link.id] ?? 0) : null}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
