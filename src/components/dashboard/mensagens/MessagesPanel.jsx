import { useState } from "react";

const tabs = [
  { id: "all", label: "Tudo" },
  { id: "people", label: "Pessoas" },
  { id: "messages", label: "Mensagens" },
  { id: "groups", label: "Grupos" },
];

export default function MessagesPanel() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="mx-auto max-w-6xl">
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {/* Cabeçalho */}
        <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
          <h1 className="text-xl font-semibold tracking-tight text-text">
            Mensagens
          </h1>
        </div>

        {/* Separadores */}
        <div className="overflow-x-auto border-b border-gray-100 px-6 sm:px-8">
          <div className="flex min-w-max gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative cursor-pointer whitespace-nowrap py-5 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "text-orange-dark"
                    : "text-gray-500 hover:text-text"
                }`}
              >
                {tab.label}

                {activeTab === tab.id && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-orange-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Estado vazio */}
        <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background">
            <i className="fas fa-comments text-2xl text-orange-primary" />
          </div>

          <h2 className="mt-6 text-sm font-semibold text-text">
            Aceite um contacto para começar a conversar.
          </h2>
        </div>
      </section>
    </div>
  );
}
