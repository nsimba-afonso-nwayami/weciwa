import { useState } from "react";
import Modal from "../../ui/Modal";

const initialNotifications = [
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
];

export default function SidebarNotifications({
  isOpen,
  onClose,
  onUnreadCountChange,
}) {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [selectedNotification, setSelectedNotification] =
    useState(null);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  function handleOpenNotification(notification) {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notification.id
          ? { ...item, unread: false }
          : item
      )
    );

    setSelectedNotification({
      ...notification,
      unread: false,
    });
  }

  function handleCloseDetails() {
    setSelectedNotification(null);
  }

  function handleBackToNotifications() {
    setSelectedNotification(null);
  }

  return (
    <>
      {/* Modal: Lista de notificações */}
      <Modal
        isOpen={isOpen && !selectedNotification}
        onClose={onClose}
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
        onClose={handleCloseDetails}
        title="Detalhes da notificação"
        size="md"
      >
        {selectedNotification && (
          <div>
            <button
              type="button"
              onClick={handleBackToNotifications}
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
