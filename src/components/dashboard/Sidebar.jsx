import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import SidebarNotifications from "./sidebar/SidebarNotifications";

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
  onToggleCollapse,
}) {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);

  const [themePreference, setThemePreference] = useState(
    () => localStorage.getItem("weciwa-theme") || "auto"
  );

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("weciwa-theme");

    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;

    const currentHour = new Date().getHours();
    return currentHour >= 18 || currentHour < 6;
  });

  // Bloquear o scroll da página quando o menu mobile estiver aberto
  useEffect(() => {
    if (!isOpen) return;

    const pageMain = document.querySelector("main");

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousMainOverflow = pageMain?.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    if (pageMain) {
      pageMain.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;

      if (pageMain) {
        pageMain.style.overflow = previousMainOverflow ?? "";
      }
    };
  }, [isOpen]);

  // Aplicar o tema
  useEffect(() => {
    const applyTheme = () => {
      let darkMode;

      if (themePreference === "auto") {
        const currentHour = new Date().getHours();
        darkMode = currentHour >= 18 || currentHour < 6;
      } else {
        darkMode = themePreference === "dark";
      }

      setIsDarkMode(darkMode);

      document.documentElement.classList.toggle("dark", darkMode);
      document.documentElement.dataset.theme = darkMode
        ? "dark"
        : "light";
    };

    applyTheme();

    const interval = setInterval(() => {
      if (themePreference === "auto") {
        applyTheme();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [themePreference]);

  // Alternar aparência
  function handleToggleTheme() {
    let nextPreference;

    if (themePreference === "auto") {
      nextPreference = isDarkMode ? "light" : "dark";
    } else if (themePreference === "light") {
      nextPreference = "dark";
    } else {
      nextPreference = "auto";
    }

    setThemePreference(nextPreference);
    localStorage.setItem("weciwa-theme", nextPreference);
  }

  const themeLabels = {
    auto: "Automático",
    light: "Claro",
    dark: "Escuro",
  };

  const themeIcons = {
    auto: "fas fa-circle-half-stroke",
    light: "fas fa-sun",
    dark: "fas fa-moon",
  };

  // Terminar sessão
  const handleLogout = () => {
    onClose();
    navigate("/");
  };

  return (
    <>
      {/* Fundo escurecido no mobile */}
      <button
        type="button"
        aria-label="Fechar menu"
        aria-hidden={!isOpen}
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        aria-label="Menu de navegação"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-hidden border-r border-[var(--border-color)] bg-[var(--color-white)] transition-[width,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isCollapsed ? "lg:w-20" : "lg:w-72"
        } lg:translate-x-0`}
      >
        {/* Logótipo e controlo do Sidebar */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-[var(--border-color)] ${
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
            <span className="text-2xl font-bold tracking-tight text-[var(--color-text)]">
              <span className="lg:hidden">WECIWA</span>

              <span className="hidden lg:inline">
                {isCollapsed ? "W" : "WECIWA"}
              </span>
            </span>
          </NavLink>

          <div className="flex items-center gap-1">
            {/* Recolher / expandir no desktop */}
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={
                isCollapsed
                  ? "Expandir menu lateral"
                  : "Recolher menu lateral"
              }
              title={isCollapsed ? "Expandir menu" : "Recolher menu"}
              className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-orange-dark dark:hover:text-orange-primary lg:flex"
            >
              <i
                className={`fas ${
                  isCollapsed
                    ? "fa-angles-right"
                    : "fa-angles-left"
                }`}
              />
            </button>

            {/* Fechar no mobile */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--color-text)] lg:hidden"
            >
              <i className="fas fa-times text-lg" />
            </button>
          </div>
        </div>

        {/* Menu principal */}
        <div
          className={`shrink-0 py-5 ${
            isCollapsed
              ? "px-5 lg:px-0 lg:text-center"
              : "px-6"
          }`}
        >
          <p
            className={`text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] ${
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
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain touch-pan-y px-3 pb-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-orange-primary/10 text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary"
                    : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-orange-dark dark:hover:text-orange-primary"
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
                    className={`${item.icon} w-5 shrink-0 text-center text-base ${
                      isActive
                        ? "text-orange-primary"
                        : "text-[var(--text-subtle)] group-hover:text-orange-primary"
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

        {/* Preferências */}
        <div
          className={`shrink-0 border-t border-[var(--border-color)] py-4 ${
            isCollapsed ? "px-3" : "px-6"
          }`}
        >
          <p
            className={`mb-3 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] ${
              isCollapsed ? "lg:hidden" : ""
            }`}
          >
            Preferências
          </p>

          {/* Notificações */}
          <button
            type="button"
            onClick={() => setShowNotifications(true)}
            title={isCollapsed ? "Notificações" : undefined}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-orange-dark dark:hover:text-orange-primary ${
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <span className="relative flex w-5 shrink-0 justify-center">
              <i className="fas fa-bell text-base" />

              {unreadCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold !text-white">
                  {unreadCount}
                </span>
              )}
            </span>

            <span
              className={`flex-1 text-left ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              Notificações
            </span>

            {unreadCount > 0 && (
              <span
                className={`rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-600 dark:bg-red-500/10 dark:text-red-400 ${
                  isCollapsed ? "lg:hidden" : ""
                }`}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Aparência */}
          <button
            type="button"
            onClick={handleToggleTheme}
            title={
              isCollapsed
                ? `Aparência: ${themeLabels[themePreference]}`
                : undefined
            }
            className={`mt-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-orange-dark dark:hover:text-orange-primary ${
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <i
              className={`${themeIcons[themePreference]} w-5 shrink-0 text-center text-base`}
            />

            <span
              className={`flex-1 text-left ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              Aparência
            </span>

            <span
              className={`text-xs text-[var(--text-subtle)] ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              {themeLabels[themePreference]}
            </span>
          </button>
        </div>

        {/* Minha conta e terminar sessão */}
        <div
          className={`shrink-0 border-t border-[var(--border-color)] py-3 ${
            isCollapsed ? "px-3" : "px-5"
          }`}
        >
          <NavLink
            to="/perfil"
            onClick={onClose}
            title={isCollapsed ? "Minha conta" : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg p-2 transition-colors ${
                isActive
                  ? "bg-orange-primary/10 dark:bg-orange-primary/15"
                  : "hover:bg-[var(--surface-muted)]"
              } ${
                isCollapsed ? "lg:justify-center" : ""
              }`
            }
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
              W
            </div>

            <div
              className={`min-w-0 flex-1 ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              <p className="truncate text-xs font-semibold text-[var(--color-text)]">
                Minha conta
              </p>

              <p className="mt-0.5 text-[11px] text-[var(--text-subtle)]">
                Utilizador
              </p>
            </div>
          </NavLink>

          {/* Terminar sessão */}
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Terminar sessão" : undefined}
            className={`mt-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400 ${
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <i className="fas fa-right-from-bracket w-5 shrink-0 text-center text-base" />

            <span className={isCollapsed ? "lg:hidden" : ""}>
              Terminar sessão
            </span>
          </button>
        </div>
      </aside>

      {/* Modal de notificações */}
      <SidebarNotifications
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        onUnreadCountChange={setUnreadCount}
      />
    </>
  );
}
