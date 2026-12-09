import { useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import ButtonLink from "../../components/ui/ButtonLink";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <title>Página não encontrada | WECIWA</title>

      <section className="flex min-h-screen items-center justify-center bg-background px-6 py-8">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">

          <img
            src="/img/404.png"
            alt="Página não encontrada"
            className="mb-4 w-full max-w-[260px] object-contain"
          />

          <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            Página não encontrada
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
            A página que procura não existe ou foi movida.
            Verifique o endereço ou escolha uma das opções abaixo.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => navigate(-1)}
            >
              <i className="fas fa-arrow-left mr-2 text-xs" />
              Voltar de onde saiu
            </Button>

            <ButtonLink href="/" variant="primary" size="md">
              <i className="fas fa-home mr-2 text-xs" />
              Página inicial
            </ButtonLink>
          </div>

        </div>
      </section>
    </>
  );
}
