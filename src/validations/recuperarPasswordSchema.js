import * as yup from "yup";

const recuperarPasswordSchema = yup.object({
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
});

export default recuperarPasswordSchema;
