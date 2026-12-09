import * as yup from "yup";

const contatosSchema = yup.object({
  nome: yup
    .string()
    .trim()
    .required("O nome completo é obrigatório.")
    .min(3, "Introduza um nome válido.")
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

  assunto: yup
    .string()
    .trim()
    .required("O assunto é obrigatório.")
    .min(3, "O assunto deve ter pelo menos 3 caracteres.")
    .max(100, "O assunto não pode ultrapassar 100 caracteres."),

  mensagem: yup
    .string()
    .trim()
    .required("A mensagem é obrigatória.")
    .min(10, "A mensagem deve ter pelo menos 10 caracteres.")
    .max(1000, "A mensagem não pode ultrapassar 1000 caracteres."),
});

export default contatosSchema;
