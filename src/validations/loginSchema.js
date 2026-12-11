import * as yup from "yup";
import { parsePhoneNumberFromString } from "libphonenumber-js";

const loginSchema = yup.object({
  phone: yup
    .string()
    .trim()
    .required("O número de telefone é obrigatório.")
    .test(
      "international-phone",
      "Introduza o número com o indicativo internacional do país (ex.: +244).",
      (value) => !value || value.startsWith("+")
    )
    .test(
      "valid-phone",
      "Introduza um número de telefone válido.",
      (value) => {
        if (!value || !value.startsWith("+")) return true;

        try {
          const phoneNumber = parsePhoneNumberFromString(value);

          return phoneNumber ? phoneNumber.isValid() : false;
        } catch {
          return false;
        }
      }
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
