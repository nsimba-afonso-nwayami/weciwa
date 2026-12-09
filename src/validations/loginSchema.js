import * as yup from "yup";

const loginSchema = yup.object({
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

  password: yup
    .string()
    .required("A palavra-passe é obrigatória.")
    .test(
      "no-spaces",
      "A palavra-passe não pode conter apenas espaços.",
      (value) => !value || value.trim().length > 0
    ),
});

export default loginSchema;
