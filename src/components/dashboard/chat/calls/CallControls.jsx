export default function CallControls({ call }) {
  const {
    callType,
    isMicrophoneEnabled,
    isCameraEnabled,
    isCameraBusy,
    isSpeakerEnabled,
    toggleMicrophone,
    toggleCamera,
    toggleSpeaker,
    endCall,
  } = call;

  if (!callType) return null;

  return (
    <div className="flex items-center justify-center gap-5 border-t border-gray-100 bg-white py-4 dark:border-[#383838] dark:bg-[#242424] sm:gap-8">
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
            ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#2D2D2D] dark:text-[#F5F5F5] dark:hover:bg-[#383838]"
            : "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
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
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#2D2D2D] dark:text-[#F5F5F5] dark:hover:bg-[#383838]"
              : "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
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
        onClick={toggleSpeaker}
        title={isSpeakerEnabled ? "Desactivar som" : "Activar som"}
        aria-label="Alternar som"
        className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors ${
          isSpeakerEnabled
            ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#2D2D2D] dark:text-[#F5F5F5] dark:hover:bg-[#383838]"
            : "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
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
        className="video-call-white flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-red-600 transition-colors hover:bg-red-700"
      >
        <i className="fas fa-phone-slash" />
      </button>
    </div>
  );
}
