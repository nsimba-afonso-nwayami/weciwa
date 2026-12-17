import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";

const SIDEBAR_STORAGE_KEY = "weciwa-sidebar-collapsed";

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;

    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
  });

  // Guardar estado do sidebar
  useEffect(() => {
    localStorage.setItem(
      SIDEBAR_STORAGE_KEY,
      String(isSidebarCollapsed)
    );
  }, [isSidebarCollapsed]);

  // Adaptar a altura da aplicação ao teclado virtual
  useEffect(() => {
    const visualViewport = window.visualViewport;

    const updateViewportHeight = () => {
      const height = visualViewport
        ? visualViewport.height
        : window.innerHeight;

      document.documentElement.style.setProperty(
        "--weciwa-viewport-height",
        `${height}px`
      );
    };

    updateViewportHeight();

    window.addEventListener("resize", updateViewportHeight);
    visualViewport?.addEventListener("resize", updateViewportHeight);
    visualViewport?.addEventListener("scroll", updateViewportHeight);

    return () => {
      window.removeEventListener("resize", updateViewportHeight);
      visualViewport?.removeEventListener("resize", updateViewportHeight);
      visualViewport?.removeEventListener("scroll", updateViewportHeight);

      document.documentElement.style.removeProperty(
        "--weciwa-viewport-height"
      );
    };
  }, []);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((previous) => !previous);
  };

  return (
    <div
      className="relative overflow-hidden bg-background"
      style={{
        height: "var(--weciwa-viewport-height, 100dvh)",
      }}
    >
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />

      {/* Botão de abrir o menu em dispositivos móveis */}
      <button
        type="button"
        onClick={() => setIsSidebarOpen(true)}
        aria-label="Abrir menu de navegação"
        title="Abrir menu"
        className="fixed left-4 top-3 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-colors hover:bg-orange-primary/10 hover:text-orange-dark lg:hidden"
      >
        <i className="fas fa-bars text-lg" />
      </button>

      <div
        className={`flex min-w-0 flex-col overflow-hidden transition-[padding] duration-300 ${
          isSidebarCollapsed ? "lg:pl-20" : "lg:pl-72"
        }`}
        style={{
          height: "var(--weciwa-viewport-height, 100dvh)",
        }}
      >
        <main className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-5 pb-4 pt-16 sm:px-8 lg:px-10 lg:pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
