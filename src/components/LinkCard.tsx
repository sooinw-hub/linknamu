"use client";

type LinkCardProps = {
  id: string;
  emoji: string;
  title: string;
  url: string;
  clicks?: number;
};

export default function LinkCard({
  id,
  emoji,
  title,
  url,
  clicks,
}: LinkCardProps) {
  const recordClick = () => {
    fetch(`/api/links/${id}/click`, { method: "POST", keepalive: true }).catch(
      () => {},
    );
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="flex min-h-18 w-full flex-col items-center justify-center rounded-3xl border border-white/70 bg-white/40 px-6 py-3 shadow-[0_8px_24px_-10px_rgba(160,90,55,0.28),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b86b4b] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span className="text-base font-semibold">
        <span aria-hidden="true" className="mr-2 text-lg">
          {emoji}
        </span>
        {title}
      </span>
      {/* 숫자가 늦게 와도 카드 높이가 변하지 않도록 자리를 잡아 둔다 */}
      <span className="min-h-4 text-xs leading-4 text-[#8a6a5e]">
        {clicks !== undefined && `클릭 ${clicks.toLocaleString("ko-KR")}회`}
      </span>
    </a>
  );
}
