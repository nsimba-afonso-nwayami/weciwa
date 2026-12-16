export default function ConversationLayout({
  header,
  children,
  composer,
}) {
  return (
    <div className="mx-auto flex h-[calc(100dvh-8rem)] min-h-0 w-full max-w-7xl flex-col overflow-hidden">
      {/* Cabeçalho */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-200 pb-4">
        {header}
      </header>

      {/* Histórico */}
      <main className="min-h-0 min-w-0 flex-1 overflow-hidden py-4">
        <div className="h-full min-h-0 overflow-hidden rounded-xl bg-background/60">
          {children}
        </div>
      </main>

      {/* Compositor fixo */}
      <footer className="shrink-0 border-t border-gray-200 bg-white pt-4">
        {composer}
      </footer>
    </div>
  );
}