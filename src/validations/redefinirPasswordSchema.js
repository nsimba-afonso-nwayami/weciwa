import * as yup from "yup";

const redefinirPasswordSchema = yup.object({
  password: yup
    .string()
    .required("A nova palavra-passe é obrigatória.")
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

export default redefinirPasswordSchema;
