import Link from "next/link";

export default function SectionTitle({
  overline,
  titulo,
  descricao,
  href,
  hrefLabel,
}: {
  overline: string;
  titulo: string;
  descricao?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">{overline}</p>
        <h2 className="text-display mt-2 text-3xl font-bold text-white sm:text-4xl">{titulo}</h2>
        {descricao && <p className="mt-3 max-w-2xl text-white/60">{descricao}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="rounded-full border border-line px-4 py-2 text-sm font-medium text-white/70 transition hover:border-lime/50 hover:text-lime"
        >
          {hrefLabel ?? "Ver tudo"} →
        </Link>
      )}
    </div>
  );
}
