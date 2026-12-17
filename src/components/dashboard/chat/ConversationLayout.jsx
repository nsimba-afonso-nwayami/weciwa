export default function ConversationLayout({
  header,
  children,
  composer,
}) {
  return (
    <div className="mx-auto flex h-full min-h-0 w-full max-w-7xl flex-col overflow-hidden">
      {/* Cabeçalho da conversa */}
      <header className="relative z-10 flex min-w-0 shrink-0 flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 pl-12 dark:border-[#383838] sm:pl-0">
        {header}
      </header>

      {/* Histórico da conversa */}
      <main className="min-h-0 min-w-0 flex-1 overflow-hidden py-3">
        <div className="h-full min-h-0 overflow-hidden rounded-xl bg-background/60">
          {children}
        </div>
      </main>

      {/* Compositor */}
      <footer className="relative z-10 shrink-0 bg-transparent pt-2">
        {composer}
      </footer>
    </div>
  );
}
