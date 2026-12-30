import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

// 보여 주기용 더미 데이터 (나중에 실제 내용으로 교체)
const profile = {
  name: "오드리 량",
  bio: "나를 사랑하는 나\n날마다, 조금씩, 천천히\n행복해 줘라",
  avatarSrc: "/오드리 량.jpg",
};

const links = [
  { emoji: "💻", title: "깃허브", href: "https://github.com/sooinw" },
  { emoji: "💼", title: "Linkedin", href: "https://www.linkedin.com" },
  { emoji: "✍️", title: "Blog", href: "https://example.com/blog" },
];

export default function Home() {
  return (
    <div className="flex flex-1 justify-center">
      <main className="flex w-full max-w-md flex-col items-center gap-10 px-7 py-16 sm:py-24">
        <ProfileHeader {...profile} />
        <nav className="flex w-full flex-col gap-5" aria-label="링크 목록">
          {links.map((link) => (
            <LinkCard key={link.title} {...link} />
          ))}
        </nav>
      </main>
    </div>
  );
}
