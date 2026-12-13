export default function SectionHeading({ eyebrow, title, accent, description }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-purple-300">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title} <span className="text-purple-400">{accent}</span>
      </h2>
      {description && <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">{description}</p>}
    </div>
  );
}
