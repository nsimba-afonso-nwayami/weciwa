import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import loginSchema from "../../validations/loginSchema";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  // Submissão assíncrona
  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Dados do login:", data);

      toast.success("Login validado com sucesso!");

      navigate("/traducao-presencial");
    } catch (error) {
      toast.error("Não foi possível realizar o login.");
    }
  };

  // Erros de validação
  const onInvalid = () => {
    toast.error("Verifique os campos e corrija os erros.");
  };

  return (
    <>
      <title>Entrar | WECIWA</title>

      {/* Cabeçalho */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          Bem-vindo de volta!
        </h1>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Entre na sua conta para continuar a comunicar sem barreiras.
        </p>
      </div>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="space-y-5"
      >
        <Input
          label="Número de telefone"
          name="phone"
          type="tel"
          placeholder="+244 923 000 000"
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

          {/* Recuperação */}
          <div className="mt-2 text-right">
            <Link
              to="/recuperar-password"
              className="text-sm font-medium text-orange-dark transition-colors hover:text-orange-primary"
            >
              Esqueceu-se da palavra-passe?
            </Link>
          </div>
        </div>

        {/* Submissão */}
        <div className="pt-2">
          <Button
            type="submit"
            fullWidth
            size="md"
            isLoading={isSubmitting}
          >
            Entrar
          </Button>
        </div>
      </form>

      {/* Cadastro */}
      <p className="mt-7 text-center text-sm text-gray-500">
        Ainda não tem uma conta?{" "}
        <Link
          to="/cadastrar"
          className="font-semibold text-orange-dark transition-colors hover:text-orange-primary"
        >
          Criar conta
        </Link>
      </p>
    </>
  );
}
