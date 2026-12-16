import { useEffect } from "react";
import { Link, Outlet } from "react-router-dom";

export default function AuthLayout({ image }) {
  useEffect(() => {
    function applyTheme() {
      const savedTheme = localStorage.getItem("weciwa-theme") || "auto";
      const currentHour = new Date().getHours();

      const isDark =
        savedTheme === "dark" ||
        (savedTheme === "auto" &&
          (currentHour >= 18 || currentHour < 6));

      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.dataset.theme = isDark ? "dark" : "light";
    }

    applyTheme();

    const interval = setInterval(applyTheme, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-background text-text transition-colors duration-300 lg:grid lg:grid-cols-2">
      {/* Secção visual */}
      <section className="relative hidden min-h-screen overflow-hidden lg:block">
        <img
          src={image}
          alt="WECIWA"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 transition-colors duration-300 dark:bg-black/65" />

        <div
          className="relative z-10 flex min-h-screen flex-col justify-between p-12"
          style={{ color: "#FFFFFF" }}
        >
          <Link
            to="/"
            className="text-3xl font-semibold tracking-wide"
            style={{ color: "#FFFFFF" }}
          >
            WECIWA
          </Link>

          <div className="max-w-lg">
            <h1
              className="mb-4 text-4xl font-semibold"
              style={{ color: "#FFFFFF" }}
            >
              Comunique-se sem fronteiras.
            </h1>

            <p
              className="text-lg"
              style={{ color: "rgba(255, 255, 255, 0.85)" }}
            >
              Aproxime pessoas através das línguas.
            </p>
          </div>

          <p
            className="text-sm"
            style={{ color: "rgba(255, 255, 255, 0.70)" }}
          >
            © {new Date().getFullYear()} WECIWA. Todos os direitos reservados.
          </p>
        </div>
      </section>

      {/* Secção de autenticação */}
      <section className="flex min-h-screen flex-col bg-white text-text transition-colors duration-300">
        <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
          {/* Logo mobile */}
          <Link
            to="/"
            className="mb-8 text-2xl font-semibold tracking-wide text-text lg:hidden"
          >
            WECIWA
          </Link>

          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>

        {/* Rodapé */}
        <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-gray-100 px-5 py-5 text-sm text-gray-400 transition-colors duration-300 dark:border-gray-700 dark:text-gray-500">
          <Link
            to="/termos"
            className="transition-colors hover:text-orange-primary"
          >
            Termos de utilização
          </Link>

          <Link
            to="/privacidade"
            className="transition-colors hover:text-orange-primary"
          >
            Política de privacidade
          </Link>
        </footer>
      </section>
    </main>
  );
}
