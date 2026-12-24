import type { Hook } from "@/lib/github";

export function HookCard({ hook }: { hook: Hook }) {
  return (
    <article className="flex h-full flex-col items-start gap-3 rounded-xl border border-black/10 p-5 dark:border-white/15">
      <h2 className="text-lg font-semibold break-words">{hook.name}</h2>
      <p className="rounded-full bg-black/5 px-2.5 py-0.5 text-xs font-medium dark:bg-white/10">
        {hook.category}
      </p>
      <p className="line-clamp-3 text-sm leading-6 break-words text-foreground/70">
        {hook.description}
      </p>
      <a
        href={hook.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto rounded text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      >
        View on GitHub<span className="sr-only">: {hook.name}</span>
      </a>
    </article>
  );
}
