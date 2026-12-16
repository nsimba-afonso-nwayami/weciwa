import { useRef, useState } from "react";

import Button from "../../ui/Button";
import Input from "../../ui/Input";

const contactTabs = [
  { id: "contacts", label: "Os meus contactos" },
  { id: "received", label: "Pedidos recebidos" },
  { id: "sent", label: "Pedidos enviados" },
  { id: "blocked", label: "Bloqueados" },
];

const importOptions = [
  {
    id: "google",
    label: "Google",
    description: "Importar da sua conta Google",
    icon: "fab fa-google",
  },
  {
    id: "phone",
    label: "Telemóvel",
    description: "Aceder aos contactos do dispositivo",
    icon: "fas fa-mobile-alt",
  },
  {
    id: "file",
    label: "Ficheiro de contactos",
    description: "Importar um ficheiro VCF ou CSV",
    icon: "fas fa-file-alt",
  },
];

const initialContacts = [
  {
    id: 1,
    name: "Maria João",
    phone: "+244 923 456 789",
    initials: "MJ",
    online: true,
  },
  {
    id: 2,
    name: "Paulo Manuel",
    phone: "+244 934 567 890",
    initials: "PM",
    online: false,
  },
  {
    id: 3,
    name: "Ana Isabel",
    phone: "+244 945 678 901",
    initials: "AI",
    online: true,
  },
  {
    id: 4,
    name: "Carlos Pedro",
    phone: "+244 956 789 012",
    initials: "CP",
    online: false,
  },
];

const initialReceived = [
  {
    id: 5,
    name: "João Miguel",
    phone: "+244 927 123 456",
    initials: "JM",
    mutual: "Pedido recebido recentemente",
  },
  {
    id: 6,
    name: "Sofia António",
    phone: "+244 933 456 123",
    initials: "SA",
    mutual: "Pedido recebido ontem",
  },
];

const initialSent = [
  {
    id: 7,
    name: "Pedro Afonso",
    phone: "+244 922 345 678",
    initials: "PA",
    date: "Enviado hoje",
  },
];

const initialBlocked = [
  {
    id: 8,
    name: "Contacto bloqueado",
    phone: "+244 911 222 333",
    initials: "CB",
  },
];

export default function ContactsPanel() {
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState("contacts");
  const [phone, setPhone] = useState("");

  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  const [contacts, setContacts] = useState(initialContacts);
  const [receivedRequests, setReceivedRequests] = useState(initialReceived);
  const [sentRequests, setSentRequests] = useState(initialSent);
  const [blockedContacts, setBlockedContacts] = useState(initialBlocked);

  const [activeImport, setActiveImport] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [showInformation, setShowInformation] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  function showFeedback(message, type = "success") {
    setFeedback(message);
    setFeedbackType(type);
  }

  function getInitials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  }

  function handleSendRequest(event) {
    event.preventDefault();

    const normalizedPhone = phone.trim();

    if (!normalizedPhone) {
      showFeedback("Introduza o número de telemóvel.", "error");
      return;
    }

    const allContacts = [
      ...contacts,
      ...receivedRequests,
      ...sentRequests,
      ...blockedContacts,
    ];

    const alreadyExists = allContacts.some(
      (contact) => contact.phone === normalizedPhone
    );

    if (alreadyExists) {
      showFeedback(
        "Este número já existe nas suas listas de contactos.",
        "error"
      );
      return;
    }

    const newRequest = {
      id: Date.now(),
      name: "Novo contacto",
      phone: normalizedPhone,
      initials: "NC",
      date: "Enviado agora",
    };

    setSentRequests((current) => [newRequest, ...current]);
    setPhone("");
    setActiveTab("sent");

    showFeedback("Pedido de contacto enviado com sucesso.");
  }

  function handleAcceptRequest(request) {
    const newContact = {
      id: request.id,
      name: request.name,
      phone: request.phone,
      initials: request.initials,
      online: false,
    };

    setContacts((current) => [newContact, ...current]);

    setReceivedRequests((current) =>
      current.filter((item) => item.id !== request.id)
    );

    showFeedback(`${request.name} foi adicionado aos seus contactos.`);
    setActiveTab("contacts");
  }

  function handleRejectRequest(requestId) {
    setReceivedRequests((current) =>
      current.filter((item) => item.id !== requestId)
    );

    showFeedback("Pedido de contacto recusado.", "info");
  }

  function handleCancelRequest(requestId) {
    setSentRequests((current) =>
      current.filter((item) => item.id !== requestId)
    );

    showFeedback("Pedido de contacto cancelado.", "info");
  }

  function handleBlockContact(contact) {
    setBlockedContacts((current) => [
      {
        ...contact,
        online: false,
      },
      ...current,
    ]);

    setContacts((current) =>
      current.filter((item) => item.id !== contact.id)
    );

    showFeedback(`${contact.name} foi bloqueado.`, "info");
  }

  function handleUnblockContact(contact) {
    setBlockedContacts((current) =>
      current.filter((item) => item.id !== contact.id)
    );

    setContacts((current) => [
      {
        ...contact,
        online: false,
      },
      ...current,
    ]);

    showFeedback(`${contact.name} foi desbloqueado.`);
  }

  function handleImportSelection(option) {
    setActiveImport(option);
    setFeedback("");

    if (option === "file") {
      fileInputRef.current?.click();
    } else if (option === "google") {
      setSelectedFile(null);
      showFeedback(
        "A importação através do Google será disponibilizada futuramente.",
        "info"
      );
    } else if (option === "phone") {
      setSelectedFile(null);
      showFeedback(
        "O acesso directo aos contactos depende das permissões do navegador.",
        "info"
      );
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const validExtensions = [".vcf", ".csv"];
    const extension = file.name
      .slice(file.name.lastIndexOf("."))
      .toLowerCase();

    if (!validExtensions.includes(extension)) {
      setSelectedFile(null);
      showFeedback("Seleccione um ficheiro .vcf ou .csv.", "error");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setFeedback("");
  }

  function handleRemoveFile() {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleImportContacts() {
    if (!selectedFile) return;

    const importedContacts = [
      {
        id: Date.now(),
        name: "Contacto importado 1",
        phone: "+244 900 000 001",
        initials: "CI",
        online: false,
      },
      {
        id: Date.now() + 1,
        name: "Contacto importado 2",
        phone: "+244 900 000 002",
        initials: "CI",
        online: false,
      },
    ];

    setContacts((current) => [...importedContacts, ...current]);

    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setActiveTab("contacts");

    showFeedback(
      "Importação demonstrativa concluída. Foram adicionados 2 contactos."
    );
  }

  function handleRefresh() {
    showFeedback("A lista de contactos está actualizada nesta demonstração.", "info");
  }

  const currentItems = {
    contacts,
    received: receivedRequests,
    sent: sentRequests,
    blocked: blockedContacts,
  }[activeTab];

  const filteredItems = currentItems.filter((contact) => {
    const search = searchTerm.toLowerCase();

    return (
      contact.name.toLowerCase().includes(search) ||
      contact.phone.toLowerCase().includes(search)
    );
  });

  const emptyMessages = {
    contacts: {
      title: "Ainda não existem contactos nesta lista.",
      description: "Os contactos adicionados aparecerão aqui.",
      icon: "fas fa-address-book",
    },
    received: {
      title: "Não existem pedidos recebidos.",
      description: "Os pedidos de contacto que receber aparecerão aqui.",
      icon: "fas fa-inbox",
    },
    sent: {
      title: "Não existem pedidos enviados.",
      description: "Os convites que enviar aparecerão aqui.",
      icon: "fas fa-paper-plane",
    },
    blocked: {
      title: "Não existem contactos bloqueados.",
      description: "Os contactos que bloquear aparecerão aqui.",
      icon: "fas fa-user-slash",
    },
  };

  function renderContactActions(contact) {
    if (activeTab === "contacts") {
      return (
        <button
          type="button"
          onClick={() => handleBlockContact(contact)}
          title="Bloquear contacto"
          aria-label={`Bloquear ${contact.name}`}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <i className="fas fa-user-slash" />
        </button>
      );
    }

    if (activeTab === "received") {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            onClick={() => handleAcceptRequest(contact)}
          >
            Aceitar
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => handleRejectRequest(contact.id)}
          >
            Recusar
          </Button>
        </div>
      );
    }

    if (activeTab === "sent") {
      return (
        <Button
          type="button"
          variant="outline"
          onClick={() => handleCancelRequest(contact.id)}
        >
          Cancelar pedido
        </Button>
      );
    }

    return (
      <Button
        type="button"
        variant="outline"
        onClick={() => handleUnblockContact(contact)}
      >
        Desbloquear
      </Button>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Cabeçalho */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text">
            Contactos
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            A ligação começa com um convite.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleRefresh}
        >
          <i className="fas fa-sync-alt mr-2" />
          Actualizar contactos
        </Button>
      </div>

      <div className="space-y-10">
        {/* Enviar pedido de contacto */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8">
            <h2 className="text-base font-semibold text-text">
              Enviar pedido de contacto
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-500">
              O pedido partilha apenas o seu nome. A presença só aparece após
              aceitação e se o contacto autorizar.
            </p>
          </div>

          <form onSubmit={handleSendRequest}>
            <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <Input
                label="Número de telemóvel"
                name="phone"
                placeholder="+244 9XX XXX XXX"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />

              <Button type="submit">
                <i className="fas fa-user-plus mr-2" />
                Enviar pedido
              </Button>
            </div>
          </form>

          <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-gray-500">
            <i className="fas fa-info-circle mt-1 shrink-0 text-orange-dark" />
            Nesta demonstração, os pedidos são simulados localmente. Não é
            enviado SMS.
          </p>

          {feedback && (
            <div
              role="status"
              className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                feedbackType === "error"
                  ? "border-red-100 bg-red-50 text-red-700"
                  : feedbackType === "info"
                    ? "border-blue-100 bg-blue-50 text-blue-700"
                    : "border-green-100 bg-green-50 text-green-700"
              }`}
            >
              <i
                className={`mt-1 ${
                  feedbackType === "error"
                    ? "fas fa-exclamation-circle"
                    : feedbackType === "info"
                      ? "fas fa-info-circle"
                      : "fas fa-check-circle"
                }`}
              />

              <span>{feedback}</span>
            </div>
          )}
        </section>

        {/* Lista de contactos */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6 sm:p-8">
            <h2 className="text-base font-semibold text-text">
              Lista de contactos
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Consulte e organize as suas ligações na WeCiwa.
            </p>
          </div>

          {/* Separadores */}
          <div className="overflow-x-auto border-b border-gray-100 px-5 sm:px-8">
            <div className="flex min-w-max gap-7">
              {contactTabs.map((tab) => {
                const count = {
                  contacts: contacts.length,
                  received: receivedRequests.length,
                  sent: sentRequests.length,
                  blocked: blockedContacts.length,
                }[tab.id];

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSearchTerm("");
                    }}
                    className={`relative flex cursor-pointer items-center gap-2 whitespace-nowrap py-5 text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "text-orange-dark"
                        : "text-gray-500 hover:text-text"
                    }`}
                  >
                    {tab.label}

                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        activeTab === tab.id
                          ? "bg-orange-primary/10 text-orange-dark"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {count}
                    </span>

                    {activeTab === tab.id && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-orange-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pesquisa */}
          {currentItems.length > 0 && (
            <div className="border-b border-gray-100 px-5 py-4 sm:px-8">
              <div className="relative">
                <i className="fas fa-search absolute top-1/2 left-4 -translate-y-1/2 text-sm text-gray-400" />

                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Pesquisar contacto..."
                  className="h-11 w-full rounded-xl border border-gray-200 bg-white pr-4 pl-11 text-sm text-text outline-none transition focus:border-orange-primary"
                />
              </div>
            </div>
          )}

          {/* Lista dinâmica */}
          {filteredItems.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {filteredItems.map((contact) => (
                <div
                  key={contact.id}
                  className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark">
                      {contact.initials}

                      {activeTab === "contacts" && contact.online && (
                        <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-text">
                        {contact.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {contact.phone}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {activeTab === "contacts"
                          ? contact.online
                            ? "Disponível"
                            : "Contacto"
                          : contact.mutual || contact.date || "Contacto"}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end">
                    {renderContactActions(contact)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background">
                <i
                  className={`${
                    searchTerm
                      ? "fas fa-search"
                      : emptyMessages[activeTab].icon
                  } text-2xl text-orange-primary`}
                />
              </div>

              <h3 className="mt-6 text-sm font-semibold text-text">
                {searchTerm
                  ? "Nenhum contacto encontrado."
                  : emptyMessages[activeTab].title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
                {searchTerm
                  ? "Experimente pesquisar por outro nome ou número."
                  : emptyMessages[activeTab].description}
              </p>
            </div>
          )}
        </section>

        {/* Importar contactos */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8">
            <h2 className="text-base font-semibold text-text">
              Importar e convidar
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Importe os contactos e escolha quem deseja convidar.
            </p>
          </div>

          {/* Opções de importação */}
          <div className="grid gap-4 md:grid-cols-3">
            {importOptions.map((option) => {
              const isActive = activeImport === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleImportSelection(option.id)}
                  className={`flex cursor-pointer items-start gap-4 rounded-xl border p-5 text-left transition-all ${
                    isActive
                      ? "border-orange-primary bg-background"
                      : "border-gray-100 bg-white hover:border-orange-primary/40 hover:bg-background/50"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isActive
                        ? "bg-orange-primary text-white"
                        : "bg-background text-orange-dark"
                    }`}
                  >
                    <i className={`${option.icon} text-lg`} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-text">
                      {option.label}
                    </span>

                    <span className="mt-2 block text-xs leading-5 text-gray-500">
                      {option.description}
                    </span>
                  </span>

                  {isActive && (
                    <i className="fas fa-check-circle mt-1 text-orange-dark" />
                  )}
                </button>
              );
            })}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".vcf,.csv,text/vcard,text/csv"
            className="hidden"
            onChange={handleFileChange}
          />

          {/* Ficheiro seleccionado */}
          {selectedFile && (
            <div className="mt-7 flex flex-col gap-4 rounded-xl border border-orange-primary/20 bg-background/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-orange-dark">
                  <i className="fas fa-file-alt text-lg" />
                </span>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text">
                    {selectedFile.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {(selectedFile.size / 1024).toFixed(1)} KB · Seleccionado
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  onClick={handleImportContacts}
                >
                  <i className="fas fa-file-import mr-2" />
                  Importar contactos
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Alterar ficheiro
                </Button>

                <button
                  type="button"
                  onClick={handleRemoveFile}
                  aria-label="Remover ficheiro"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <i className="fas fa-trash-alt" />
                </button>
              </div>
            </div>
          )}

          {!selectedFile && (
            <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-gray-200 bg-background/40 px-5 py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-400">
                <i className="fas fa-address-book text-xl" />
              </div>

              <p className="mt-4 text-sm font-medium text-text">
                Ainda não importou contactos.
              </p>

              <p className="mt-2 max-w-sm text-xs leading-6 text-gray-500">
                Escolha uma das opções acima para começar a importar os seus
                contactos.
              </p>

              <button
                type="button"
                onClick={() => {
                  setActiveImport("file");
                  fileInputRef.current?.click();
                }}
                className="mt-5 cursor-pointer text-sm font-medium text-orange-dark transition-colors hover:text-orange-primary"
              >
                <i className="fas fa-upload mr-2" />
                Seleccionar ficheiro
              </button>
            </div>
          )}

          {/* Informações adicionais */}
          <div className="mt-9 border-t border-gray-100 pt-7">
            <button
              type="button"
              onClick={() => setShowInformation((previous) => !previous)}
              aria-expanded={showInformation}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <span className="flex items-center gap-3">
                <i className="fas fa-info-circle text-orange-dark" />

                <span className="text-sm font-semibold text-text">
                  Mais informações
                </span>
              </span>

              <i
                className={`fas fa-chevron-down text-xs text-gray-400 transition-transform ${
                  showInformation ? "rotate-180" : ""
                }`}
              />
            </button>

            {showInformation && (
              <div className="mt-7 space-y-6">
                <div className="flex items-start gap-3">
                  <i className="fas fa-file-import mt-1 text-orange-dark" />

                  <p className="text-sm leading-7 text-gray-600">
                    Importe ficheiros .vcf ou .csv. Para iCloud, exporte os
                    contactos como vCard.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <i className="fas fa-globe-africa mt-1 text-orange-dark" />

                  <p className="text-sm leading-7 text-gray-600">
                    Os números locais usam o país do seu telefone verificado.
                    Para contactos de outro país, inclua o indicativo no
                    próprio número.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <i className="fas fa-lock mt-1 text-orange-dark" />

                  <p className="text-sm leading-7 text-gray-600">
                    A agenda é privada. Importar não envia convites. Pode
                    rever a lista antes de guardar ou enviar.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <i className="fas fa-user-shield mt-1 text-orange-dark" />

                  <p className="text-sm leading-7 text-gray-600">
                    No piloto, pode enviar até 20 convites por dia. Importar
                    não envia mensagens.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <i className="fas fa-mobile-alt mt-1 text-orange-dark" />

                  <p className="text-sm leading-7 text-gray-600">
                    O acesso directo aos contactos do telemóvel depende do
                    navegador.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Rodapé informativo */}
        <div className="flex flex-col gap-2 border-t border-gray-100 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-gray-400">
            WeCiwa
          </p>

          <p className="text-xs leading-5 text-gray-400">
            Dados demonstrativos · Horas apresentadas em Angola.
          </p>
        </div>
      </div>
    </div>
  );
}
