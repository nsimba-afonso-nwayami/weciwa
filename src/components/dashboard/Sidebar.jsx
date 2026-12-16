import { NavLink } from "react-router-dom";

const menuItems = [
  {
    label: "Tradução presencial",
    icon: "fas fa-language",
    path: "/traducao-presencial",
  },
  {
    label: "Tutor WeCiwa",
    icon: "fas fa-graduation-cap",
    path: "/tutor-weciwa",
  },
  {
    label: "Praticar",
    icon: "fas fa-microphone-lines",
    path: "/praticar",
  },
  {
    label: "Turmas",
    icon: "fas fa-users",
    path: "/turmas",
  },
  {
    label: "O meu perfil",
    icon: "fas fa-user",
    path: "/perfil",
  },
  {
    label: "Contactos",
    icon: "fas fa-address-book",
    path: "/contactos",
  },
  {
    label: "Mensagens",
    icon: "fas fa-message",
    path: "/mensagens",
  },
  {
    label: "Grupos",
    icon: "fas fa-user-group",
    path: "/grupos",
  },
  {
    label: "Aparelhos e segurança",
    icon: "fas fa-shield-halved",
    path: "/aparelhos-seguranca",
  },
];

export default function Sidebar({
  isOpen,
  onClose,
  isCollapsed,
}) {
  return (
    <>
      {/* Fundo escurecido no mobile */}
      <button
        type="button"
        aria-label="Fechar menu"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-white shadow-xl transition-[width,transform,background-color,border-color] duration-300 ease-in-out dark:border-gray-700 dark:bg-white ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isCollapsed ? "lg:w-20" : "lg:w-72"
        } lg:translate-x-0`}
      >
        {/* Logótipo */}
        <div
          className={`flex h-20 shrink-0 items-center border-b border-gray-200 dark:border-gray-700 ${
            isCollapsed
              ? "justify-between px-5 lg:justify-center lg:px-0"
              : "justify-between px-6"
          }`}
        >
          <NavLink
            to="/traducao-presencial"
            onClick={onClose}
            title="WECIWA"
            className="flex items-center"
          >
            <span className="text-2xl font-bold tracking-tight text-text">
              <span className="lg:hidden">WECIWA</span>

              <span className="hidden lg:inline">
                {isCollapsed ? "W" : "WECIWA"}
              </span>

              <span className="text-orange-primary">.</span>
            </span>
          </NavLink>

          {/* Fechar no mobile */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-background hover:text-text lg:hidden"
          >
            <i className="fas fa-times text-lg" />
          </button>
        </div>

        {/* Identificação */}
        <div
          className={`shrink-0 py-6 ${
            isCollapsed
              ? "px-5 lg:px-0 lg:text-center"
              : "px-6"
          }`}
        >
          <p
            className={`text-xs font-semibold uppercase tracking-wider text-gray-400 ${
              isCollapsed ? "lg:hidden" : ""
            }`}
          >
            Menu principal
          </p>

          {isCollapsed && (
            <div className="hidden justify-center lg:flex">
              <span className="h-1 w-6 rounded-full bg-orange-primary/30" />
            </div>
          )}
        </div>

        {/* Navegação */}
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-5">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "bg-orange-primary/10 text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary"
                    : "text-gray-600 hover:bg-background hover:text-orange-dark dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-orange-primary"
                } ${
                  isCollapsed
                    ? "lg:justify-center lg:px-0"
                    : ""
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i
                    className={`${item.icon} w-5 shrink-0 text-center text-base transition-colors duration-300 ${
                      isActive
                        ? "text-orange-primary"
                        : "text-gray-400 group-hover:text-orange-primary dark:text-gray-500"
                    }`}
                  />

                  <span
                    className={`truncate ${
                      isCollapsed ? "lg:hidden" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Identificação da plataforma */}
        <div
          className={`shrink-0 border-t border-gray-200 py-4 dark:border-gray-700 ${
            isCollapsed ? "px-3" : "px-6"
          }`}
        >
          <div
            className={`flex items-center gap-3 ${
              isCollapsed ? "lg:justify-center" : ""
            }`}
            title="WECIWA — Comunicação sem fronteiras"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
              <i className="fas fa-globe" />
            </div>

            <div className={isCollapsed ? "lg:hidden" : ""}>
              <p className="text-xs font-semibold text-text">
                WECIWA
              </p>

              <p className="mt-0.5 text-[11px] text-gray-400">
                Comunicação sem fronteiras
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
