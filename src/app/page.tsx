import { Suspense } from "react";
import { connection } from "next/server";
import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/lib/links";
import { getClickCounts } from "@/lib/mongodb";

function LinkList({ counts }: { counts?: Record<string, number> }) {
  return (
    <nav className="flex w-full flex-col gap-5" aria-label="링크 목록">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          {...link}
          clicks={counts ? (counts[link.id] ?? 0) : undefined}
        />
      ))}
    </nav>
  );
}

// 클릭 수는 접속할 때마다 DB에서 새로 읽는다
async function LinkListWithCounts() {
  await connection();
  return <LinkList counts={await getClickCounts()} />;
}

export default function Home() {
  return (
    <div className="flex flex-1 justify-center">
      <main className="flex w-full max-w-md flex-col items-center gap-10 px-7 py-16 sm:py-24">
        <ProfileHeader {...profile} />
        {/* DB 응답을 기다리는 동안에도 링크는 바로 누를 수 있다 */}
        <Suspense fallback={<LinkList />}>
          <LinkListWithCounts />
        </Suspense>
      </main>
    </div>
  );
}
