import { useEffect, useRef, useState } from "react";

import Button from "../../ui/Button";

import ConversationLayout from "../chat/ConversationLayout";
import MessageList from "../chat/MessageList";
import MessageBubble from "../chat/MessageBubble";
import MessageComposer from "../chat/MessageComposer";

function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export default function PracticeConversation({ practice, onBack }) {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "received",
      content: `Olá! Que bom que começámos a praticar ${practice.language}. Como estás hoje?`,
      createdAt: new Date(Date.now() - 120000),
    },
    {
      id: 2,
      type: "sent",
      content: "Olá! Estou bem, obrigado. E tu?",
      createdAt: new Date(Date.now() - 60000),
    },
    {
      id: 3,
      type: "received",
      content: "Também estou bem! Vamos conversar um pouco para praticar.",
      createdAt: new Date(Date.now() - 30000),
    },
  ]);

  const [isThinking, setIsThinking] = useState(false);
  const [callType, setCallType] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [callError, setCallError] = useState("");
  const [localStream, setLocalStream] = useState(null);

  const [isMicrophoneEnabled, setIsMicrophoneEnabled] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(true);
  const [isCameraBusy, setIsCameraBusy] = useState(false);
  const [isSpeakerEnabled, setIsSpeakerEnabled] = useState(true);

  const [callDuration, setCallDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoRefresh, setVideoRefresh] = useState(0);

  const responseTimeoutRef = useRef(null);
  const localVideoRef = useRef(null);
  const videoStageRef = useRef(null);

  function getCurrentTime() {
    return new Date();
  }

  function getPracticeResponse(text) {
    const normalized = text.trim().toLowerCase();

    if (
      normalized.includes("olá") ||
      normalized.includes("hello") ||
      normalized.includes("bom dia")
    ) {
      return "Olá! Como estás? É sempre bom praticar contigo.";
    }

    if (
      normalized.includes("obrigado") ||
      normalized.includes("obrigada") ||
      normalized.includes("thank you")
    ) {
      return "De nada! Continua a praticar. Estás a melhorar!";
    }

    if (
      normalized.includes("como se diz") ||
      normalized.includes("como dizer")
    ) {
      return "Podemos aprender essa expressão juntos. Tenta escrever a frase e vamos praticar.";
    }

    return "Muito bem! Continua. É através destas conversas que conseguimos melhorar a nossa comunicação.";
  }

  function simulateResponse(content) {
    setIsThinking(true);

    responseTimeoutRef.current = setTimeout(() => {
      const response = getPracticeResponse(content);

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          type: "received",
          content: response,
          createdAt: getCurrentTime(),
        },
      ]);

      setIsThinking(false);
    }, 1800);
  }

  function handleSendMessage(event) {
    event.preventDefault();

    const content = message.trim();

    if (!content || isThinking) return;

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        type: "sent",
        content,
        createdAt: getCurrentTime(),
      },
    ]);

    setMessage("");
    simulateResponse(content);
  }

  function handleSendAudio(audioDraft) {
    if (!audioDraft?.url || isThinking) return;

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        type: "sent",
        content: "Mensagem de áudio",
        audioUrl: audioDraft.url,
        createdAt: getCurrentTime(),
      },
    ]);

    simulateResponse("Enviei uma mensagem de áudio.");
  }

  async function startCall(type) {
    setCallError("");
    setIsConnecting(true);

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          "O navegador não permite aceder à câmara ou ao microfone. Utilize uma ligação HTTPS ou localhost."
        );
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: type === "video",
      });

      setLocalStream(stream);
      setCallType(type);
      setCallDuration(0);
      setIsMicrophoneEnabled(true);
      setIsCameraEnabled(type === "video");
      setIsSpeakerEnabled(true);
    } catch (error) {
      let errorMessage =
        "Não foi possível iniciar a chamada. Verifique as permissões dos dispositivos.";

      if (
        error.name === "NotAllowedError" ||
        error.name === "PermissionDeniedError"
      ) {
        errorMessage =
          "Não autorizou o acesso ao microfone ou à câmara. Permita o acesso nas definições do navegador e tente novamente.";
      } else if (
        error.name === "NotFoundError" ||
        error.name === "DevicesNotFoundError"
      ) {
        errorMessage =
          "Não foi encontrado um microfone ou uma câmara disponível neste aparelho.";
      } else if (
        error.name === "NotReadableError" ||
        error.name === "TrackStartError"
      ) {
        errorMessage =
          "O microfone ou a câmara já está a ser utilizado por outra aplicação.";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setCallError(errorMessage);
    } finally {
      setIsConnecting(false);
    }
  }

  async function toggleCamera() {
    if (!localStream || isCameraBusy) return;

    setIsCameraBusy(true);
    setCallError("");

    try {
      if (isCameraEnabled) {
        // Interromper e remover a faixa de vídeo da transmissão local.
        localStream.getVideoTracks().forEach((track) => {
          localStream.removeTrack(track);
          track.stop();
        });

        setIsCameraEnabled(false);
        setVideoRefresh((current) => current + 1);
      } else {
        // Solicitar novamente acesso à câmara.
        const cameraStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        const videoTracks = cameraStream.getVideoTracks();

        if (!videoTracks.length) {
          throw new Error("Não foi possível obter imagem da câmara.");
        }

        videoTracks.forEach((track) => {
          localStream.addTrack(track);
        });

        setIsCameraEnabled(true);
        setVideoRefresh((current) => current + 1);
      }
    } catch (error) {
      let errorMessage =
        "Não foi possível activar a câmara. Verifique as permissões do navegador.";

      if (
        error.name === "NotAllowedError" ||
        error.name === "PermissionDeniedError"
      ) {
        errorMessage =
          "O acesso à câmara foi recusado. Autorize a utilização da câmara nas definições do navegador.";
      } else if (
        error.name === "NotFoundError" ||
        error.name === "DevicesNotFoundError"
      ) {
        errorMessage = "Não foi encontrada nenhuma câmara disponível.";
      } else if (
        error.name === "NotReadableError" ||
        error.name === "TrackStartError"
      ) {
        errorMessage =
          "A câmara está a ser utilizada por outra aplicação.";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setCallError(errorMessage);
    } finally {
      setIsCameraBusy(false);
    }
  }

  function toggleMicrophone() {
    const nextValue = !isMicrophoneEnabled;

    localStream?.getAudioTracks().forEach((track) => {
      track.enabled = nextValue;
    });

    setIsMicrophoneEnabled(nextValue);
  }

  function endCall() {
    localStream?.getTracks().forEach((track) => track.stop());

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }

    setLocalStream(null);
    setCallType(null);
    setCallDuration(0);
    setIsCameraEnabled(false);
    setIsMicrophoneEnabled(true);
    setIsFullscreen(false);
    setCallError("");
  }

  async function toggleFullscreen() {
    const stage = videoStageRef.current;

    if (!stage) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await stage.requestFullscreen();
      }
    } catch {
      setCallError(
        "Não foi possível activar o ecrã inteiro neste navegador."
      );
    }
  }

  function renderMessage(item) {
    return (
      <MessageBubble
        key={item.id}
        sent={item.type === "sent"}
        time={item.createdAt.toLocaleTimeString("pt-AO", {
          hour: "2-digit",
          minute: "2-digit",
        })}
        text={item.content}
        audioUrl={item.audioUrl}
      />
    );
  }

  // Associar a transmissão ao elemento de vídeo.
  useEffect(() => {
    const video = localVideoRef.current;

    if (!video || !localStream || callType !== "video") return;

    video.srcObject = localStream;
    video.play().catch(() => {});
  }, [localStream, callType, videoRefresh]);

  // Detectar entrada e saída do modo de ecrã inteiro.
  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  // Libertar os dispositivos ao desmontar o componente.
  useEffect(() => {
    return () => {
      localStream?.getTracks().forEach((track) => track.stop());
    };
  }, [localStream]);

  // Duração da chamada.
  useEffect(() => {
    if (!callType) return undefined;

    const interval = setInterval(() => {
      setCallDuration((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [callType]);

  useEffect(() => {
    return () => {
      if (responseTimeoutRef.current) {
        clearTimeout(responseTimeoutRef.current);
      }
    };
  }, []);

  return (
    <ConversationLayout
      header={
        <>
          <div className="flex min-w-0 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="!h-10 !w-10 !shrink-0 !rounded-full !p-0"
            >
              <i className="fas fa-arrow-left" />
            </Button>

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark">
              {practice.initials}

              {practice.online && (
                <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
              )}
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-text">
                {practice.name}
              </h1>

              <p className="truncate text-xs text-gray-500">
                {callType
                  ? callType === "video"
                    ? "Videochamada em curso"
                    : "Chamada de voz em curso"
                  : `Prática de ${practice.language}`}
              </p>
            </div>

            {callType && (
              <div className="ml-2 hidden shrink-0 rounded-full bg-orange-primary/10 px-3 py-1.5 text-xs font-semibold tabular-nums text-orange-dark sm:block">
                <i className="fas fa-clock mr-2" />
                {formatDuration(callDuration)}
              </div>
            )}
          </div>

          {!callType && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => startCall("audio")}
                disabled={isConnecting}
                title="Chamada de voz"
                aria-label="Iniciar chamada de voz"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark transition-colors hover:bg-orange-primary/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <i className="fas fa-phone text-sm" />
              </button>

              <button
                type="button"
                onClick={() => startCall("video")}
                disabled={isConnecting}
                title="Videochamada"
                aria-label="Iniciar videochamada"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark transition-colors hover:bg-orange-primary/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <i className="fas fa-video text-sm" />
              </button>
            </div>
          )}
        </>
      }
      composer={
        callType ? (
          <div className="flex items-center justify-center gap-5 py-3 sm:gap-8">
            <button
              type="button"
              onClick={toggleMicrophone}
              title={
                isMicrophoneEnabled
                  ? "Desactivar microfone"
                  : "Activar microfone"
              }
              aria-label="Alternar microfone"
              className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors ${
                isMicrophoneEnabled
                  ? "bg-gray-100 text-text hover:bg-gray-200"
                  : "bg-red-50 text-red-600"
              }`}
            >
              <i
                className={`fas ${
                  isMicrophoneEnabled
                    ? "fa-microphone"
                    : "fa-microphone-slash"
                }`}
              />
            </button>

            {callType === "video" && (
              <button
                type="button"
                onClick={toggleCamera}
                disabled={isCameraBusy}
                title={
                  isCameraEnabled
                    ? "Desactivar câmara"
                    : "Activar câmara"
                }
                aria-label="Alternar câmara"
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors disabled:cursor-wait disabled:opacity-50 ${
                  isCameraEnabled
                    ? "bg-gray-100 text-text hover:bg-gray-200"
                    : "bg-red-50 text-red-600"
                }`}
              >
                <i
                  className={`fas ${
                    isCameraBusy
                      ? "fa-spinner fa-spin"
                      : isCameraEnabled
                        ? "fa-video"
                        : "fa-video-slash"
                  }`}
                />
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsSpeakerEnabled((current) => !current)}
              title={isSpeakerEnabled ? "Desactivar som" : "Activar som"}
              aria-label="Alternar som"
              className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors ${
                isSpeakerEnabled
                  ? "bg-gray-100 text-text hover:bg-gray-200"
                  : "bg-red-50 text-red-600"
              }`}
            >
              <i
                className={`fas ${
                  isSpeakerEnabled
                    ? "fa-volume-high"
                    : "fa-volume-xmark"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={endCall}
              title="Terminar chamada"
              aria-label="Terminar chamada"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white transition-colors hover:bg-red-600"
            >
              <i className="fas fa-phone-slash" />
            </button>
          </div>
        ) : (
          <MessageComposer
            message={message}
            onMessageChange={setMessage}
            onSubmit={handleSendMessage}
            onSendAudio={handleSendAudio}
            showRecognition
            placeholder="Escreva uma mensagem..."
            maxLength={1000}
            inputLabel={`Escrever mensagem para ${practice.name}`}
          />
        )
      }
    >
      {callType === "video" ? (
        <div
          ref={videoStageRef}
          className={`relative h-full min-h-0 w-full overflow-hidden bg-gray-950 ${
            isFullscreen ? "flex items-center justify-center" : ""
          }`}
        >
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className={`absolute inset-0 h-full w-full object-cover ${
              isCameraEnabled ? "block" : "hidden"
            }`}
          />

          {!isCameraEnabled && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 text-white">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/10 text-3xl font-semibold">
                {practice.initials}
              </div>

              <p className="mt-5 text-lg font-medium">
                Câmara desligada
              </p>

              <p className="mt-2 text-sm text-white/60">
                Active a câmara para voltar a mostrar o vídeo.
              </p>
            </div>
          )}

          <div className="absolute left-4 top-4 flex flex-col gap-1 rounded-xl bg-black/50 px-4 py-3 text-white backdrop-blur-sm sm:left-6 sm:top-6">
            <span className="font-medium">{practice.name}</span>
            <span className="text-xs text-white/80">
              Videochamada
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={
              isFullscreen
                ? "Sair do ecrã inteiro"
                : "Abrir em ecrã inteiro"
            }
            aria-label={
              isFullscreen
                ? "Sair do ecrã inteiro"
                : "Abrir em ecrã inteiro"
            }
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70 sm:right-6 sm:top-6"
          >
            <i
              className={`fas ${
                isFullscreen ? "fa-compress" : "fa-expand"
              }`}
            />
          </button>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 text-xs text-white backdrop-blur-sm sm:bottom-6 sm:left-6">
            <span
              className={`h-2 w-2 rounded-full ${
                isMicrophoneEnabled ? "bg-green-400" : "bg-red-400"
              }`}
            />
            Microfone {isMicrophoneEnabled ? "activo" : "desactivado"}
          </div>

          {callError && (
            <div
              role="alert"
              className="absolute bottom-4 left-1/2 z-10 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border border-red-200 bg-white p-3 text-sm text-red-700 shadow-lg sm:bottom-6"
            >
              <div className="flex items-start gap-3">
                <i className="fas fa-exclamation-circle mt-0.5" />
                <span className="min-w-0 flex-1">{callError}</span>
                <button
                  type="button"
                  onClick={() => setCallError("")}
                  aria-label="Fechar aviso"
                  className="shrink-0 cursor-pointer"
                >
                  <i className="fas fa-times" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : callType === "audio" ? (
        <div className="flex h-full min-h-0 flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 px-6">
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-orange-primary/15 text-4xl font-semibold text-orange-dark sm:h-40 sm:w-40 sm:text-5xl">
            {practice.initials}
          </div>

          <h2 className="mt-8 text-xl font-semibold text-text">
            {practice.name}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Chamada de voz
          </p>

          <p className="mt-6 text-sm font-medium tabular-nums text-text">
            {formatDuration(callDuration)}
          </p>

          <p className="mt-5 text-xs text-gray-400">
            Interface de demonstração
          </p>
        </div>
      ) : (
        <div className="flex h-full min-h-0 flex-col">
          {callError && (
            <div
              role="alert"
              className="mx-4 mt-3 flex shrink-0 items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              <i className="fas fa-exclamation-circle mt-0.5" />

              <div className="min-w-0 flex-1">{callError}</div>

              <button
                type="button"
                onClick={() => setCallError("")}
                aria-label="Fechar aviso"
                className="shrink-0 cursor-pointer"
              >
                <i className="fas fa-times" />
              </button>
            </div>
          )}

          {isConnecting && (
            <div className="mx-4 mt-3 flex shrink-0 items-center gap-2 rounded-xl bg-orange-primary/10 p-3 text-sm text-orange-dark">
              <i className="fas fa-spinner fa-spin" />
              A aguardar autorização dos dispositivos...
            </div>
          )}

          <MessageList
            messages={messages}
            isThinking={isThinking}
            renderMessage={renderMessage}
            emptyTitle="Comece a praticar"
            emptyDescription={`Envie uma mensagem para ${practice.name} e comece a praticar ${practice.language}.`}
            emptyIcon="fa-comments"
            className="h-full min-h-0 overflow-y-auto overscroll-contain px-4 py-5"
          />
        </div>
      )}
    </ConversationLayout>
  );
}
