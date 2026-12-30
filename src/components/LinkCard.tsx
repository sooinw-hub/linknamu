type LinkCardProps = {
  emoji: string;
  title: string;
  href: string;
};

export default function LinkCard({ emoji, title, href }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-base font-semibold shadow-[0_8px_24px_-10px_rgba(160,90,55,0.28),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b86b4b] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span aria-hidden="true" className="mr-2 text-lg">
        {emoji}
      </span>
      {title}
    </a>
  );
}
