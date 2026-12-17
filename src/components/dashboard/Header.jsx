export default function Header({
  onMenuClick,
  isSidebarCollapsed,
}) {
  return (
    <header
      className={`fixed right-0 top-0 z-30 flex h-16 items-center bg-transparent px-4 transition-[left] duration-300 sm:px-8 ${
        isSidebarCollapsed ? "lg:left-20" : "lg:left-72"
      }`}
    >
      {/* Abrir menu no mobile */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Abrir menu de navegação"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors duration-200 hover:bg-orange-primary/10 hover:text-orange-dark lg:hidden"
      >
        <i className="fas fa-bars text-lg" />
      </button>
    </header>
  );
}
