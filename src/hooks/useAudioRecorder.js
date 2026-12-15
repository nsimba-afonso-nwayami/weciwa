import { useEffect, useRef, useState } from "react";

export default function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioDraft, setAudioDraft] = useState(null);
  const [audioError, setAudioError] = useState("");

  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const cancelRecordingRef = useRef(false);
  const audioUrlsRef = useRef(new Set());

  const createAudioUrl = (blob) => {
    const url = URL.createObjectURL(blob);
    audioUrlsRef.current.add(url);
    return url;
  };

  const releaseAudioUrl = (url) => {
    if (!url) return;

    URL.revokeObjectURL(url);
    audioUrlsRef.current.delete(url);
  };

  const stopMediaStream = () => {
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    mediaStreamRef.current = null;
  };

  const startRecording = async () => {
    setAudioError("");

    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setAudioError(
        "O seu navegador não suporta a gravação de mensagens de áudio."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      mediaStreamRef.current = stream;
      audioChunksRef.current = [];
      cancelRecordingRef.current = false;

      const mimeTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/ogg;codecs=opus",
        "audio/mp4",
      ];

      const supportedType = mimeTypes.find((type) =>
        MediaRecorder.isTypeSupported(type)
      );

      const recorder = supportedType
        ? new MediaRecorder(stream, { mimeType: supportedType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        stopMediaStream();
        setIsRecording(false);

        if (cancelRecordingRef.current) return;

        if (!blob.size) {
          setAudioError("Não foi possível gravar o áudio. Tente novamente.");
          return;
        }

        const url = createAudioUrl(blob);

        setAudioDraft({
          blob,
          url,
          type: blob.type,
        });
      };

      recorder.onerror = () => {
        setAudioError("Ocorreu um erro durante a gravação.");
        stopMediaStream();
        setIsRecording(false);
      };

      recorder.start();
      setIsRecording(true);
    } catch (error) {
      stopMediaStream();

      if (
        error.name === "NotAllowedError" ||
        error.name === "PermissionDeniedError"
      ) {
        setAudioError(
          "Permita o acesso ao microfone no navegador para gravar mensagens."
        );
      } else {
        setAudioError(
          "Não foi possível aceder ao microfone. Verifique o dispositivo e tente novamente."
        );
      }
    }
  };

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === "recording") {
      recorder.stop();
    }
  };

  const cancelRecording = () => {
    cancelRecordingRef.current = true;

    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === "recording") {
      recorder.stop();
    }

    stopMediaStream();
    setIsRecording(false);
    setAudioError("");
  };

  const discardAudio = () => {
    if (audioDraft?.url) {
      releaseAudioUrl(audioDraft.url);
    }

    setAudioDraft(null);
    setAudioError("");
  };

  // Limpa apenas a pré-visualização.
  // O URL continua activo porque passa a pertencer à mensagem enviada.
  const consumeAudioDraft = () => {
    setAudioDraft(null);
    setAudioError("");
  };

  const clearAudioError = () => {
    setAudioError("");
  };

  useEffect(() => {
    return () => {
      const recorder = mediaRecorderRef.current;

      if (recorder && recorder.state !== "inactive") {
        recorder.ondataavailable = null;
        recorder.onstop = null;
        recorder.onerror = null;
        recorder.stop();
      }

      stopMediaStream();

      audioUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      audioUrlsRef.current.clear();
    };
  }, []);

  return {
    isRecording,
    audioDraft,
    audioError,
    startRecording,
    stopRecording,
    cancelRecording,
    discardAudio,
    consumeAudioDraft,
    clearAudioError,
  };
}
