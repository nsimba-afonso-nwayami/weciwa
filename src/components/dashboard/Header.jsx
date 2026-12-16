import { useNavigate } from "react-router-dom";

export default function Header({ onMenuClick, isSidebarCollapsed }) {
  const navigate = useNavigate();

  return (
    <header
      className={`fixed right-0 top-0 z-30 flex h-16 items-center gap-2 bg-transparent px-4 transition-[left] duration-300 sm:px-8 ${
        isSidebarCollapsed ? "lg:left-20" : "lg:left-72"
      }`}
    >
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Abrir menu de navegação"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-orange-primary/10 hover:text-orange-dark lg:hidden"
      >
        <i className="fas fa-bars text-lg" />
      </button>

      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="Regressar à página anterior"
        title="Voltar"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-orange-primary/10 hover:text-orange-dark"
      >
        <i className="fas fa-arrow-left text-base" />
      </button>
    </header>
  );
}
