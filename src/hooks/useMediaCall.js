import { useCallback, useEffect, useRef, useState } from "react";

export function formatCallDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export default function useMediaCall() {
  const [callType, setCallType] = useState(null);
  const [localStream, setLocalStream] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [callError, setCallError] = useState("");

  const [isMicrophoneEnabled, setIsMicrophoneEnabled] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(false);
  const [isCameraBusy, setIsCameraBusy] = useState(false);
  const [isSpeakerEnabled, setIsSpeakerEnabled] = useState(true);

  const [callDuration, setCallDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoRefresh, setVideoRefresh] = useState(0);

  const localVideoRef = useRef(null);
  const videoStageRef = useRef(null);
  const streamRef = useRef(null);
  const cameraRequestRef = useRef(false);
  const connectingRef = useRef(false);
  const mountedRef = useRef(true);

  const getErrorMessage = useCallback((error, action = "call") => {
    if (
      error.name === "NotAllowedError" ||
      error.name === "PermissionDeniedError"
    ) {
      return action === "camera"
        ? "O acesso à câmara foi recusado. Autorize a utilização da câmara nas definições do navegador."
        : "O acesso ao microfone ou à câmara foi recusado. Autorize a utilização nas definições do navegador.";
    }

    if (
      error.name === "NotFoundError" ||
      error.name === "DevicesNotFoundError"
    ) {
      return "Não foi encontrado um microfone ou uma câmara disponível neste aparelho.";
    }

    if (
      error.name === "NotReadableError" ||
      error.name === "TrackStartError"
    ) {
      return "O microfone ou a câmara já está a ser utilizado por outra aplicação.";
    }

    return (
      error.message ||
      "Não foi possível realizar a operação. Verifique as permissões dos dispositivos."
    );
  }, []);

  const startCall = useCallback(async (type) => {
    if (
      connectingRef.current ||
      streamRef.current ||
      !["audio", "video"].includes(type)
    ) {
      return;
    }

    connectingRef.current = true;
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

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;

      setLocalStream(stream);
      setCallType(type);
      setCallDuration(0);
      setIsMicrophoneEnabled(true);
      setIsCameraEnabled(type === "video");
      setIsSpeakerEnabled(true);
    } catch (error) {
      if (mountedRef.current) {
        setCallError(getErrorMessage(error));
      }
    } finally {
      connectingRef.current = false;

      if (mountedRef.current) {
        setIsConnecting(false);
      }
    }
  }, [getErrorMessage]);

  const toggleMicrophone = useCallback(() => {
    const stream = streamRef.current;
    if (!stream) return;

    const nextValue = !isMicrophoneEnabled;

    stream.getAudioTracks().forEach((track) => {
      track.enabled = nextValue;
    });

    setIsMicrophoneEnabled(nextValue);
  }, [isMicrophoneEnabled]);

  const toggleCamera = useCallback(async () => {
    const stream = streamRef.current;

    if (!stream || isCameraBusy || cameraRequestRef.current) return;

    cameraRequestRef.current = true;
    setIsCameraBusy(true);
    setCallError("");

    try {
      if (isCameraEnabled) {
        stream.getVideoTracks().forEach((track) => {
          stream.removeTrack(track);
          track.stop();
        });

        setIsCameraEnabled(false);
        setVideoRefresh((current) => current + 1);
      } else {
        const cameraStream =
          await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });

        const tracks = cameraStream.getVideoTracks();

        if (!tracks.length) {
          cameraStream.getTracks().forEach((track) => track.stop());
          throw new Error("Não foi possível obter imagem da câmara.");
        }

        if (!mountedRef.current || streamRef.current !== stream) {
          cameraStream.getTracks().forEach((track) => track.stop());
          return;
        }

        tracks.forEach((track) => {
          stream.addTrack(track);
        });

        cameraStream.getAudioTracks().forEach((track) => track.stop());

        setIsCameraEnabled(true);
        setVideoRefresh((current) => current + 1);
      }
    } catch (error) {
      if (mountedRef.current) {
        setCallError(getErrorMessage(error, "camera"));
      }
    } finally {
      cameraRequestRef.current = false;

      if (mountedRef.current) {
        setIsCameraBusy(false);
      }
    }
  }, [isCameraEnabled, isCameraBusy, getErrorMessage]);

  const toggleSpeaker = useCallback(() => {
    setIsSpeakerEnabled((current) => !current);
  }, []);

  const endCall = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());

    streamRef.current = null;
    connectingRef.current = false;
    cameraRequestRef.current = false;

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }

    setLocalStream(null);
    setCallType(null);
    setCallDuration(0);
    setIsCameraEnabled(false);
    setIsMicrophoneEnabled(true);
    setIsSpeakerEnabled(true);
    setIsFullscreen(false);
    setCallError("");
    setIsCameraBusy(false);
    setIsConnecting(false);
  }, []);

  const toggleFullscreen = useCallback(async () => {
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
  }, []);

  const clearCallError = useCallback(() => {
    setCallError("");
  }, []);

  useEffect(() => {
    const video = localVideoRef.current;
    const stream = streamRef.current;

    if (!video || !stream || callType !== "video") return;

    video.srcObject = stream;
    video.play().catch(() => {});

    return () => {
      if (video.srcObject === stream) {
        video.srcObject = null;
      }
    };
  }, [localStream, callType, videoRefresh]);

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

  useEffect(() => {
    if (!callType) return undefined;

    const interval = setInterval(() => {
      setCallDuration((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [callType]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  return {
    callType,
    localStream,
    isConnecting,
    callError,
    isMicrophoneEnabled,
    isCameraEnabled,
    isCameraBusy,
    isSpeakerEnabled,
    callDuration,
    isFullscreen,
    localVideoRef,
    videoStageRef,
    startCall,
    toggleMicrophone,
    toggleCamera,
    toggleSpeaker,
    toggleFullscreen,
    endCall,
    clearCallError,
  };
}
