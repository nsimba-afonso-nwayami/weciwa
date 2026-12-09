import * as yup from "yup";

const verificarEmailSchema = yup.object({
  code: yup
    .string()
    .trim()
    .required("O código de verificação é obrigatório.")
    .matches(
      /^\d{6}$/,
      "O código deve conter exatamente 6 dígitos."
    ),
});

export default verificarEmailSchema;
