
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import Modal from "../ui/Modal";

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
  onToggleCollapse,
}) {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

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

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Nova mensagem recebida",
      message: "Recebeu uma nova mensagem de um contacto.",
      content:
        "Tem uma nova mensagem na sua caixa de entrada. Aceda à área de mensagens para consultar a conversa e responder ao seu contacto.",
      time: "Há 5 minutos",
      date: "11 de dezembro de 2026",
      unread: true,
      icon: "fas fa-message",
    },
    {
      id: 2,
      title: "Sessão de tradução",
      message: "A sua sessão de tradução está disponível.",
      content:
        "Pode iniciar uma nova sessão de tradução presencial. Aceda à área de tradução para selecionar os idiomas e começar a comunicar.",
      time: "Há 30 minutos",
      date: "11 de dezembro de 2026",
      unread: true,
      icon: "fas fa-language",
    },
    {
      id: 3,
      title: "Novo convite para grupo",
      message: "Foi convidado para participar num grupo.",
      content:
        "Recebeu um convite para participar num grupo no WECIWA. Consulte a área de grupos para visualizar os detalhes do convite.",
      time: "Ontem",
      date: "10 de dezembro de 2026",
      unread: false,
      icon: "fas fa-user-group",
    },
  ]);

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

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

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

  // Abrir notificação
  const handleOpenNotification = (notification) => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((item) =>
        item.id === notification.id
          ? { ...item, unread: false }
          : item
      )
    );

    setShowNotifications(false);

    setSelectedNotification({
      ...notification,
      unread: false,
    });
  };

  const handleCloseNotification = () => {
    setSelectedNotification(null);
  };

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
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-white transition-[width,transform,background-color,border-color] duration-300 ease-in-out dark:border-[#383838] dark:bg-[#171717] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isCollapsed ? "lg:w-20" : "lg:w-72"
        } lg:translate-x-0`}
      >
        {/* Logótipo e controlo do Sidebar */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-gray-100 dark:border-[#383838] ${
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
              title={
                isCollapsed
                  ? "Expandir menu"
                  : "Recolher menu"
              }
              className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-background hover:text-orange-dark dark:text-[#B0B0B0] dark:hover:bg-[#2D2D2D] dark:hover:text-orange-primary lg:flex"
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
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-background hover:text-text dark:text-[#B0B0B0] dark:hover:bg-[#2D2D2D] dark:hover:text-[#F5F5F5] lg:hidden"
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
            className={`text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-[#929292] ${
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
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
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
                    : "text-gray-600 hover:bg-background hover:text-orange-dark dark:text-[#B0B0B0] dark:hover:bg-[#2D2D2D] dark:hover:text-orange-primary"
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
                        : "text-gray-400 group-hover:text-orange-primary dark:text-[#929292] dark:group-hover:text-orange-primary"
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
          className={`shrink-0 border-t border-gray-100 py-4 dark:border-[#383838] ${
            isCollapsed ? "px-3" : "px-6"
          }`}
        >
          <p
            className={`mb-3 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-[#929292] ${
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
            className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-background hover:text-orange-dark dark:text-[#B0B0B0] dark:hover:bg-[#2D2D2D] dark:hover:text-orange-primary ${
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <span className="relative flex w-5 shrink-0 justify-center">
              <i className="fas fa-bell text-base" />

              {unreadCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold text-white">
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
            className={`mt-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-background hover:text-orange-dark dark:text-[#B0B0B0] dark:hover:bg-[#2D2D2D] dark:hover:text-orange-primary ${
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
              className={`text-xs text-gray-400 dark:text-[#929292] ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              {themeLabels[themePreference]}
            </span>
          </button>
        </div>

        {/* Minha conta e terminar sessão */}
        <div
          className={`shrink-0 border-t border-gray-100 py-3 dark:border-[#383838] ${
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
                  : "hover:bg-background dark:hover:bg-[#2D2D2D]"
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
              <p className="truncate text-xs font-semibold text-text">
                Minha conta
              </p>

              <p className="mt-0.5 text-[11px] text-gray-400 dark:text-[#929292]">
                Utilizador
              </p>
            </div>
          </NavLink>

          {/* Terminar sessão */}
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Terminar sessão" : undefined}
            className={`mt-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-[#B0B0B0] dark:hover:bg-red-500/10 dark:hover:text-red-400 ${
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

      {/* Modal: Lista de notificações */}
      <Modal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        title="Notificações"
        size="md"
      >
        <div>
          <div className="mb-5">
            <h3 className="text-base font-semibold text-text">
              Todas as notificações
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {unreadCount > 0
                ? `Tem ${unreadCount} notificações por ler.`
                : "Não tem notificações por ler."}
            </p>
          </div>

          <div className="space-y-3">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                onClick={() => handleOpenNotification(notification)}
                className={`flex w-full cursor-pointer gap-3 rounded-lg border border-gray-200 p-4 text-left transition-colors hover:border-orange-primary/50 hover:bg-background dark:border-[#383838] dark:hover:bg-[#2D2D2D] ${
                  notification.unread
                    ? "bg-orange-primary/5 dark:bg-orange-primary/10"
                    : "bg-white dark:bg-[#242424]"
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
                  <i className={`${notification.icon} text-base`} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-text">
                      {notification.title}
                    </h4>

                    {notification.unread && (
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-primary" />
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {notification.message}
                  </p>

                  <span className="mt-2 block text-[11px] text-gray-400">
                    {notification.time}
                  </span>
                </div>

                <div className="flex shrink-0 items-center">
                  <i className="fas fa-chevron-right text-xs text-gray-400" />
                </div>
              </button>
            ))}

            {notifications.length === 0 && (
              <div className="py-10 text-center">
                <i className="fas fa-bell-slash text-3xl text-gray-300" />

                <p className="mt-3 text-sm font-medium text-gray-700 dark:text-[#D5D5D5]">
                  Sem notificações
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Quando receber notificações, elas aparecerão aqui.
                </p>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Modal: Detalhes da notificação */}
      <Modal
        isOpen={Boolean(selectedNotification)}
        onClose={handleCloseNotification}
        title="Detalhes da notificação"
        size="md"
      >
        {selectedNotification && (
          <div>
            <button
              type="button"
              onClick={() => {
                setSelectedNotification(null);
                setShowNotifications(true);
              }}
              className="mb-6 flex cursor-pointer items-center gap-2 text-sm font-medium text-orange-dark transition-colors hover:text-orange-primary"
            >
              <i className="fas fa-arrow-left text-xs" />
              Voltar às notificações
            </button>

            <div className="flex items-start gap-4 border-b border-gray-100 pb-5 dark:border-[#383838]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
                <i className={`${selectedNotification.icon} text-xl`} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-text">
                  {selectedNotification.title}
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  {selectedNotification.date} · {selectedNotification.time}
                </p>
              </div>
            </div>

            <div className="py-6">
              <h4 className="mb-3 text-sm font-semibold text-text">
                Mensagem
              </h4>

              <p className="text-sm leading-7 text-gray-600 dark:text-[#C4C4C4]">
                {selectedNotification.content}
              </p>
            </div>

            <div className="flex items-center gap-2 border-t border-gray-100 pt-4 dark:border-[#383838]">
              <i className="fas fa-check-circle text-sm text-orange-primary" />

              <span className="text-xs text-gray-500">
                Esta notificação foi marcada como lida.
              </span>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
