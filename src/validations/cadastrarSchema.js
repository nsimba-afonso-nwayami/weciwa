import * as yup from "yup";

const cadastrarSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("O nome completo é obrigatório.")
    .test(
      "full-name",
      "Introduza pelo menos o primeiro e o último nome.",
      (value) => {
        if (!value) return false;

        const names = value.trim().split(/\s+/);

        return (
          names.length >= 2 &&
          names.every((name) => name.length >= 2)
        );
      }
    )
    .matches(
      /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u,
      "O nome contém caracteres inválidos."
    ),

  email: yup
    .string()
    .trim()
    .required("O e-mail é obrigatório.")
    .email("Introduza um endereço de e-mail válido.")
    .test(
      "no-spaces",
      "O e-mail não pode conter espaços.",
      (value) => !value || !/\s/.test(value)
    ),

  phone: yup
    .string()
    .transform((value) =>
      value ? value.replace(/[\s().-]/g, "") : value
    )
    .required("O telefone é obrigatório.")
    .matches(
      /^\+?[1-9]\d{8,14}$/,
      "Introduza um número válido com indicativo internacional."
    ),

  password: yup
    .string()
    .required("A palavra-passe é obrigatória.")
    .min(8, "A palavra-passe deve ter pelo menos 8 caracteres.")
    .matches(
      /[A-Z]/,
      "Deve conter pelo menos uma letra maiúscula."
    )
    .matches(
      /[a-z]/,
      "Deve conter pelo menos uma letra minúscula."
    )
    .matches(
      /\d/,
      "Deve conter pelo menos um número."
    )
    .matches(
      /[^A-Za-z0-9]/,
      "Deve conter pelo menos um carácter especial."
    )
    .matches(
      /^\S+$/,
      "A palavra-passe não pode conter espaços."
    ),

  password_confirmation: yup
    .string()
    .required("A confirmação da palavra-passe é obrigatória.")
    .oneOf(
      [yup.ref("password")],
      "As palavras-passe não correspondem."
    ),
});

export default cadastrarSchema;
