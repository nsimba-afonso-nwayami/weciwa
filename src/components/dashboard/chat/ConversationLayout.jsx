
export default function ConversationLayout({
  header,
  children,
  composer,
}) {
  return (
    <div className="mx-auto flex h-[calc(100%+3rem)] min-h-0 w-full max-w-7xl -mt-12 flex-col overflow-hidden lg:mt-0 lg:h-full">
      {/* Cabeçalho */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3 pl-12 pt-1 sm:gap-4 lg:pl-0 lg:pt-0 lg:pb-4">
        {header}
      </header>

      {/* Histórico da conversa */}
      <main className="min-h-0 min-w-0 flex-1 overflow-hidden py-3">
        <div className="h-full min-h-0 overflow-hidden rounded-xl bg-background/60">
          {children}
        </div>
      </main>

      {/* Compositor */}
      <footer className="z-10 shrink-0 bg-transparent pt-2">
        {composer}
      </footer>
    </div>
  );
}
