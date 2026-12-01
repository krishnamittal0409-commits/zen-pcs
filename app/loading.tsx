export default function Loading() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <div className="h-16 border-b border-zinc-800 bg-zinc-950/90 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="h-8 w-36 animate-pulse rounded-lg bg-zinc-800" />
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 animate-pulse rounded-full bg-zinc-800" />
          <div className="h-6 w-6 animate-pulse rounded-full bg-zinc-800" />
          <div className="h-6 w-6 animate-pulse rounded-full bg-zinc-800" />
        </div>
      </div>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <div className="h-24 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-52 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/40"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
