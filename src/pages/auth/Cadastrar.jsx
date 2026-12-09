import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import cadastrarSchema from "../../validations/cadastrarSchema";

export default function Cadastrar() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(cadastrarSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      password_confirmation: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Dados do cadastro:", data);

      toast.success("Dados validados com sucesso!");

      navigate("/verificar-email");
    } catch (error) {
      toast.error("Não foi possível realizar o cadastro.");
    }
  };

  const onInvalid = () => {
    toast.error("Verifique os campos e corrija os erros.");
  };

  return (
    <>
      <title>Criar conta | WECIWA</title>

      {/* Cabeçalho */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          Criar a sua conta
        </h1>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Crie a sua conta e comece a comunicar sem barreiras linguísticas.
        </p>
      </div>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="space-y-5"
      >
        <Input
          label="Nome completo"
          name="name"
          type="text"
          placeholder="Introduza o seu nome"
          register={register}
          error={errors.name}
        />

        <Input
          label="E-mail"
          name="email"
          type="email"
          placeholder="exemplo@email.com"
          register={register}
          error={errors.email}
        />

        <Input
          label="Telefone"
          name="phone"
          type="tel"
          placeholder="+244 900 000 000"
          register={register}
          error={errors.phone}
        />

        {/* Palavra-passe */}
        <div className="relative">
          <Input
            label="Palavra-passe"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Introduza a sua palavra-passe"
            register={register}
            error={errors.password}
            className="pr-12"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword
                ? "Ocultar palavra-passe"
                : "Mostrar palavra-passe"
            }
            className="absolute right-0 top-9 flex cursor-pointer items-center px-4 py-3 text-gray-400 transition-colors hover:text-orange-dark"
          >
            <i
              className={`fas ${
                showPassword ? "fa-eye-slash" : "fa-eye"
              }`}
            />
          </button>
        </div>

        {/* Confirmar palavra-passe */}
        <div className="relative">
          <Input
            label="Confirmar palavra-passe"
            name="password_confirmation"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Repita a sua palavra-passe"
            register={register}
            error={errors.password_confirmation}
            className="pr-12"
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            aria-label={
              showConfirmPassword
                ? "Ocultar confirmação da palavra-passe"
                : "Mostrar confirmação da palavra-passe"
            }
            className="absolute right-0 top-9 flex cursor-pointer items-center px-4 py-3 text-gray-400 transition-colors hover:text-orange-dark"
          >
            <i
              className={`fas ${
                showConfirmPassword ? "fa-eye-slash" : "fa-eye"
              }`}
            />
          </button>
        </div>

        {/* Submissão */}
        <div className="pt-2">
          <Button
            type="submit"
            fullWidth
            size="md"
            isLoading={isSubmitting}
          >
            Criar conta
          </Button>
        </div>
      </form>

      {/* Acesso */}
      <p className="mt-7 text-center text-sm text-gray-500">
        Já tem uma conta?{" "}
        <Link
          to="/"
          className="font-semibold text-orange-dark transition-colors hover:text-orange-primary"
        >
          Entrar
        </Link>
      </p>
    </>
  );
}
