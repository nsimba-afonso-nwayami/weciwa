import { useEffect, useMemo, useRef, useState } from "react";

import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";

import languages from "../../../utils/languages";

const availabilityOptions = [
  { value: "available", label: "Disponível" },
  { value: "busy", label: "Ocupado" },
  { value: "do-not-disturb", label: "Não incomodar" },
];

const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

const allowedPhotoTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function ProfilePanel() {
  const photoInputRef = useRef(null);

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoError, setPhotoError] = useState("");

  const [name, setName] = useState("");
  const [spokenLanguage, setSpokenLanguage] = useState("pt-AO");
  const [receivedLanguage, setReceivedLanguage] = useState("pt-AO");
  const [availability, setAvailability] = useState("available");

  const [sharePresence, setSharePresence] = useState(true);
  const [shareReadReceipts, setShareReadReceipts] = useState(true);

  const phone = "+244940134292";

  const sortedLanguages = useMemo(
    () =>
      [...languages].sort((a, b) =>
        a.label.localeCompare(b.label, "pt", {
          sensitivity: "base",
        })
      ),
    []
  );

  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setPhotoError("");

    if (!allowedPhotoTypes.includes(file.type)) {
      setPhotoError("Formato inválido. Utilize JPEG, PNG ou WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("A fotografia não pode ultrapassar 5 MB.");
      event.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setPhoto(file);
    setPhotoPreview(imageUrl);
  }

  function handleSubmit(event) {
    event.preventDefault();

    // A gravação dos dados será integrada posteriormente.
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Cabeçalho */}
      <div className="mb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-text">
              Um número, os seus idiomas
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Gerencie os seus dados pessoais, idiomas e disponibilidade.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
            <i className="fas fa-check-circle" />
            Telefone verificado
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-10">
          {/* Número de telefone */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8">
              <h2 className="text-base font-semibold text-text">
                Mensagens
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                O seu número de telefone é utilizado para comunicar na WeCiwa.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-background/60 p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-text">
                    O seu número de telefone
                  </p>

                  <p className="mt-3 text-lg font-semibold tracking-wide text-text">
                    {phone}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Verificado por SMS
                  </p>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
                  <i className="fas fa-shield-alt" />
                  Verificado
                </span>
              </div>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-gray-500">
              <i className="fas fa-lock mt-1 shrink-0" />
              Esta conta utiliza apenas este número verificado.
            </p>
          </section>

          {/* Dados pessoais */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8">
              <h2 className="text-base font-semibold text-text">
                Dados pessoais
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Personalize a forma como aparece para os seus contactos.
              </p>
            </div>

            {/* Fotografia de perfil */}
            <div className="flex flex-col gap-7 sm:flex-row sm:items-center">
              <div className="flex shrink-0 flex-col items-center sm:w-32">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-background">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Fotografia de perfil"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <i className="fas fa-user text-3xl text-gray-300" />
                  )}
                </div>

                <span className="mt-3 text-xs text-gray-500">
                  {photo ? "Fotografia seleccionada" : "Sem fotografia"}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text">
                  Fotografia de perfil{" "}
                  <span className="font-normal text-gray-400">
                    (opcional)
                  </span>
                </p>

                <p className="mt-2 text-xs leading-6 text-gray-500">
                  JPEG, PNG ou WebP, até 5 MB. Pode adicionar mais tarde.
                </p>

                <input
                  ref={photoInputRef}
                  id="profilePhoto"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                <Button
                  type="button"
                  variant="outline"
                  className="mt-4"
                  onClick={() => photoInputRef.current?.click()}
                >
                  <i className="fas fa-camera mr-2" />
                  Alterar fotografia
                </Button>

                {photoError && (
                  <p
                    role="alert"
                    className="mt-3 text-xs leading-5 text-red-600"
                  >
                    <i className="fas fa-exclamation-circle mr-1" />
                    {photoError}
                  </p>
                )}
              </div>
            </div>

            {/* Nome de apresentação */}
            <div className="mt-9 border-t border-gray-100 pt-7">
              <Input
                label="Nome de apresentação"
                name="displayName"
                placeholder="Como pretende aparecer para os contactos?"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
          </section>

          {/* Idiomas */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8">
              <h2 className="text-base font-semibold text-text">
                Os meus idiomas
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Defina os idiomas utilizados nas suas conversas.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <Select
                label="Idioma em que fala"
                name="spokenLanguage"
                options={sortedLanguages}
                value={spokenLanguage}
                onChange={(event) => setSpokenLanguage(event.target.value)}
                size="md"
              />

              <Select
                label="Idioma em que recebe"
                name="receivedLanguage"
                options={sortedLanguages}
                value={receivedLanguage}
                onChange={(event) => setReceivedLanguage(event.target.value)}
                size="md"
              />
            </div>

            <div className="mt-8 rounded-xl border border-orange-primary/10 bg-background p-5">
              <div className="flex items-start gap-3">
                <i className="fas fa-info-circle mt-1 text-orange-dark" />

                <p className="text-sm leading-7 text-gray-600">
                  Idiomas por ordem alfabética. Escreva para pesquisar. A
                  disponibilidade de tradução e voz será validada por idioma.
                </p>
              </div>
            </div>
          </section>

          {/* Disponibilidade */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8">
              <h2 className="text-base font-semibold text-text">
                Disponibilidade
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Escolha o estado que os seus contactos poderão consultar.
              </p>
            </div>

            <div className="max-w-md">
              <Select
                label="O meu estado"
                name="availability"
                options={availabilityOptions}
                value={availability}
                onChange={(event) => setAvailability(event.target.value)}
                size="md"
              />
            </div>
          </section>

          {/* Privacidade */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8">
              <h2 className="text-base font-semibold text-text">
                Privacidade
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Controle as informações partilhadas durante as conversas.
              </p>
            </div>

            <div className="space-y-7">
              <label className="flex cursor-pointer items-start gap-4">
                <input
                  type="checkbox"
                  checked={sharePresence}
                  onChange={(event) =>
                    setSharePresence(event.target.checked)
                  }
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-orange-primary"
                />

                <span className="text-sm leading-6 text-text">
                  Partilhar a minha presença com contactos aceites.
                </span>
              </label>

              <div className="border-t border-gray-100" />

              <label className="flex cursor-pointer items-start gap-4">
                <input
                  type="checkbox"
                  checked={shareReadReceipts}
                  onChange={(event) =>
                    setShareReadReceipts(event.target.checked)
                  }
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-orange-primary"
                />

                <span className="text-sm leading-6 text-text">
                  Partilhar confirmações de leitura com contactos que também
                  autorizem.
                </span>
              </label>
            </div>

            <div className="mt-9 rounded-xl border border-gray-100 bg-background/60 p-5">
              <p className="text-sm leading-7 text-gray-600">
                <i className="fas fa-shield-alt mr-2 text-orange-dark" />
                A ligação é calculada pelo servidor; a disponibilidade é uma
                escolha sua. A presença só é partilhada com contactos aceites
                quando autoriza. O telefone e os idiomas mantêm-se privados.
              </p>
            </div>
          </section>
        </div>

        {/* Guardar perfil */}
        <div className="mt-10 flex justify-end border-t border-gray-100 pt-7">
          <Button type="submit">
            <i className="fas fa-save mr-2" />
            Guardar perfil
          </Button>
        </div>
      </form>
    </div>
  );
}
