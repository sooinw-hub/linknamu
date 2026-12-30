import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  avatarSrc: string;
};

export default function ProfileHeader({
  name,
  bio,
  avatarSrc,
}: ProfileHeaderProps) {
  // 소개의 첫 줄은 강조해서 보여 준다
  const [headline, ...rest] = bio.split("\n");

  return (
    <header className="flex w-full flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-white/40 p-1.5 shadow-[0_18px_40px_-12px_rgba(160,90,55,0.4),0_4px_10px_-4px_rgba(160,90,55,0.25)]">
        <Image
          src={avatarSrc}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="h-36 w-36 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-4 max-w-xs text-[15px] leading-7 whitespace-pre-line break-keep text-[#7a5c51]">
        <strong className="mb-1 block text-lg font-bold text-[#b4532f]">
          {headline}
        </strong>
        {rest.join("\n")}
      </p>
    </header>
  );
}
