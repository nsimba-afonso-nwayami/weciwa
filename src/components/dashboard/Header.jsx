import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Modal from "../ui/Modal";

export default function Header({
  onMenuClick,
  onToggleSidebar,
  isSidebarCollapsed,
}) {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  // Preferência do tema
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

  // Aplica o tema à aplicação inteira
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

  // Alternar tema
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

  const handleLogout = () => {
    // Implementar encerramento de sessão na integração com o backend.
    navigate("/");
  };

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
      <header
        className={`fixed left-0 right-0 top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-4 transition-[left,background-color,border-color] duration-300 dark:border-gray-700 dark:bg-white sm:px-8 ${
          isSidebarCollapsed ? "lg:left-20" : "lg:left-72"
        }`}
      >
        {/* Navegação e título */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          {/* Menu mobile */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Abrir menu de navegação"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-text transition-colors hover:bg-background lg:hidden"
          >
            <i className="fas fa-bars text-lg" />
          </button>

          {/* Recolher / expandir sidebar */}
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={
              isSidebarCollapsed
                ? "Expandir menu lateral"
                : "Recolher menu lateral"
            }
            title={
              isSidebarCollapsed
                ? "Expandir menu"
                : "Recolher menu"
            }
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-background hover:text-orange-dark lg:flex"
          >
            <i
              className={`fas ${
                isSidebarCollapsed
                  ? "fa-angles-right"
                  : "fa-angles-left"
              }`}
            />
          </button>

          {/* Regressar */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Regressar à página anterior"
            title="Voltar"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-background hover:text-orange-dark"
          >
            <i className="fas fa-arrow-left" />
          </button>

          {/* Título */}
          <h1 className="truncate text-sm font-semibold tracking-tight text-text sm:text-lg">
            WECIWA
          </h1>
        </div>

        {/* Ações do cabeçalho */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          {/* Mensagens */}
          <button
            type="button"
            onClick={() => navigate("/mensagens")}
            aria-label="Ver mensagens"
            title="Mensagens"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-background hover:text-orange-dark"
          >
            <i className="fas fa-message text-lg" />
          </button>

          {/* Notificações */}
          <button
            type="button"
            onClick={() => setShowNotifications(true)}
            aria-label="Ver notificações"
            title="Notificações"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-background hover:text-orange-dark"
          >
            <i className="fas fa-bell text-lg" />

            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Tema claro / escuro */}
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={
              isDarkMode
                ? "Activar modo claro"
                : "Activar modo escuro"
            }
            title={
              themePreference === "auto"
                ? `Tema automático · ${isDarkMode ? "Escuro" : "Claro"}`
                : `Tema ${isDarkMode ? "escuro" : "claro"} · Clique para alterar`
            }
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-background hover:text-orange-dark"
          >
            <i
              className={`fas ${
                isDarkMode ? "fa-sun" : "fa-moon"
              } text-lg transition-transform duration-300`}
            />
          </button>

          <div className="hidden h-9 w-px bg-gray-200 sm:block" />

          {/* Dados do utilizador */}
          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark">
              W
            </div>

            <div className="hidden min-w-0 md:block">
              <p className="max-w-36 truncate text-sm font-semibold text-text">
                Minha conta
              </p>

              <p className="text-xs text-gray-400">
                Utilizador
              </p>
            </div>
          </div>

          {/* Terminar sessão */}
          <button
            type="button"
            onClick={handleLogout}
            title="Terminar sessão"
            aria-label="Terminar sessão"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <i className="fas fa-right-from-bracket text-lg" />
          </button>
        </div>
      </header>

      {/* Modal: Lista de notificações */}
      <Modal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        title="Notificações"
        size="md"
      >
        <div>
          {/* Resumo */}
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

          {/* Lista */}
          <div className="space-y-3">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                onClick={() => handleOpenNotification(notification)}
                className={`flex w-full cursor-pointer gap-3 rounded-lg border border-gray-200 p-4 text-left transition-colors hover:border-orange-primary/50 hover:bg-background dark:border-gray-700 ${
                  notification.unread
                    ? "bg-orange-primary/5"
                    : "bg-white"
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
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

                <p className="mt-3 text-sm font-medium text-gray-700">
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

      {/* Modal: Leitura da notificação */}
      <Modal
        isOpen={Boolean(selectedNotification)}
        onClose={handleCloseNotification}
        title="Detalhes da notificação"
        size="md"
      >
        {selectedNotification && (
          <div>
            {/* Voltar à lista */}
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

            {/* Cabeçalho da notificação */}
            <div className="flex items-start gap-4 border-b border-gray-100 pb-5 dark:border-gray-700">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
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

            {/* Conteúdo */}
            <div className="py-6">
              <h4 className="mb-3 text-sm font-semibold text-text">
                Mensagem
              </h4>

              <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                {selectedNotification.content}
              </p>
            </div>

            {/* Estado */}
            <div className="flex items-center gap-2 border-t border-gray-100 pt-4 dark:border-gray-700">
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
