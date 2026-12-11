import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Input from "../../ui/Input";
import Button from "../../ui/Button";

export default function DevicesSecurityPanel() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPassword = watch("newPassword");

  const handleRefresh = async () => {
    setIsRefreshing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Lista de aparelhos actualizada.");
    } catch {
      toast.error("Não foi possível actualizar os aparelhos.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Alteração de palavra-passe:", data);

      toast.success("Palavra-passe validada com sucesso!");
      reset();
    } catch {
      toast.error("Não foi possível alterar a palavra-passe.");
    }
  };

  const onInvalid = () => {
    toast.error("Verifique os campos e corrija os erros.");
  };

  const passwordFields = [
    {
      label: "Palavra-passe actual",
      name: "currentPassword",
      placeholder: "Introduza a palavra-passe actual",
      visible: showCurrentPassword,
      toggle: () => setShowCurrentPassword((prev) => !prev),
      error: errors.currentPassword,
      validation: {
        required: "Introduza a palavra-passe actual.",
      },
    },
    {
      label: "Nova palavra-passe",
      name: "newPassword",
      placeholder: "Introduza a nova palavra-passe",
      visible: showNewPassword,
      toggle: () => setShowNewPassword((prev) => !prev),
      error: errors.newPassword,
      validation: {
        required: "Introduza a nova palavra-passe.",
        minLength: {
          value: 8,
          message: "A palavra-passe deve ter pelo menos 8 caracteres.",
        },
      },
    },
    {
      label: "Repetir nova palavra-passe",
      name: "confirmPassword",
      placeholder: "Repita a nova palavra-passe",
      visible: showConfirmPassword,
      toggle: () => setShowConfirmPassword((prev) => !prev),
      error: errors.confirmPassword,
      validation: {
        required: "Repita a nova palavra-passe.",
        validate: (value) =>
          value === newPassword || "As palavras-passe não coincidem.",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Aparelhos */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
              Os seus aparelhos
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              A sua conta permite apenas uma sessão activa. Ao entrar noutro
              aparelho, este acesso será encerrado automaticamente.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="shrink-0"
          >
            <i
              className={`fas fa-sync-alt mr-2 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            {isRefreshing ? "A actualizar..." : "Actualizar aparelhos"}
          </Button>
        </div>

        {/* Tabela de aparelhos */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-8">
                  Aparelho
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Último contacto com o servidor
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-8">
                  Acesso
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b border-gray-100 last:border-0">
                <td className="px-6 py-5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
                      <i className="fas fa-desktop text-sm" />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-text">
                        Navegador no computador
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Este aparelho
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5 text-sm text-gray-600">
                  11/12/2026, 15:38:11
                </td>

                <td className="px-6 py-5 sm:px-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    Activo
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Paginação */}
        <div className="flex flex-col gap-3 border-t border-gray-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-xs text-gray-500">
            1–1 de 1 itens
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Página</span>
            <span className="flex h-8 min-w-8 items-center justify-center rounded-lg border border-gray-200 bg-white font-medium text-text">
              1
            </span>
            <span>de 1</span>
          </div>
        </div>
      </section>

      {/* Alterar palavra-passe */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold tracking-tight text-text">
            Alterar palavra-passe
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Apenas este aparelho pode manter a sessão activa.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          noValidate
          className="max-w-2xl space-y-6"
        >
          {passwordFields.map((field) => (
            <div key={field.name} className="relative">
              <Input
                label={field.label}
                name={field.name}
                type={field.visible ? "text" : "password"}
                placeholder={field.placeholder}
                register={register}
                error={field.error}
                className="pr-12"
                {...{
                  register: undefined,
                }}
              />

              <button
                type="button"
                onClick={field.toggle}
                aria-label={
                  field.visible
                    ? "Ocultar palavra-passe"
                    : "Mostrar palavra-passe"
                }
                className="absolute right-0 top-9 flex cursor-pointer items-center px-4 py-3 text-gray-400 transition-colors hover:text-orange-dark"
              >
                <i
                  className={`fas ${
                    field.visible ? "fa-eye-slash" : "fa-eye"
                  }`}
                />
              </button>
            </div>
          ))}

          <div className="pt-2">
            <Button
              type="submit"
              size="md"
              isLoading={isSubmitting}
            >
              Alterar palavra-passe
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
