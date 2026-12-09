import { Link, Outlet } from "react-router-dom";

export default function AuthLayout({ image }) {
  return (
    <main className="min-h-screen bg-background lg:grid lg:grid-cols-2">

      {/* Área visual */}
      <section className="relative hidden min-h-screen overflow-hidden lg:block">
        <img
          src={image}
          alt="WECIWA"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 flex min-h-screen flex-col justify-between p-12 xl:p-16">

          <Link
            to="/"
            className="w-fit text-3xl font-bold tracking-tight text-white"
          >
            WECIWA<span className="text-orange-primary">.</span>
          </Link>

          <div className="max-w-md pb-8">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white xl:text-5xl">
              Comunique-se sem fronteiras.
            </h2>

            <p className="mt-4 text-base leading-7 text-white/80">
              Aproxime pessoas através das línguas.
            </p>
          </div>

          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} WECIWA. Todos os direitos reservados.
          </p>
        </div>
      </section>

      {/* Área de autenticação */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 lg:px-12 xl:px-20">

        <div className="w-full max-w-md">

          {/* Logótipo mobile */}
          <Link
            to="/"
            className="mb-10 block text-center text-2xl font-bold tracking-tight text-text lg:hidden"
          >
            WECIWA<span className="text-orange-primary">.</span>
          </Link>

          <Outlet />

          <p className="mt-12 text-center text-xs text-gray-400">
            Ao continuar, concorda com os nossos{" "}
            <Link
              to="/termos"
              className="font-medium text-orange-dark transition-colors hover:text-orange-primary"
            >
              Termos de utilização
            </Link>
            {" "}e{" "}
            <Link
              to="/privacidade"
              className="font-medium text-orange-dark transition-colors hover:text-orange-primary"
            >
              Política de privacidade
            </Link>.
          </p>

        </div>
      </section>

    </main>
  );
}
