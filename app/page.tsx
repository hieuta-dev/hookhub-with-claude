import { HookCard } from "@/app/components/hook-card";
import { hooks } from "@/data/hooks";
import { getHook } from "@/lib/github";

export default async function Home() {
  const results = await Promise.all(hooks.map(getHook));
  const visibleHooks = results.filter((hook) => hook !== null);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">HookHub</h1>
        <p className="text-foreground/70">
          Discover open source hooks for Claude Code.
        </p>
      </header>

      <main className="flex-1">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleHooks.map((hook) => (
            <li key={hook.repo}>
              <HookCard hook={hook} />
            </li>
          ))}
        </ul>
      </main>

      <footer className="flex flex-col gap-1 text-sm text-foreground/70">
        <p>Hooks run commands on your machine. Review the code before installing.</p>
        <p>HookHub is not affiliated with Anthropic.</p>
      </footer>
    </div>
  );
}
