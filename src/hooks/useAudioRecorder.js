import { useCallback, useEffect, useRef, useState } from "react";

export default function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioDraft, setAudioDraft] = useState(null);
  const [audioError, setAudioError] = useState("");

  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const cancelRecordingRef = useRef(false);
  const audioUrlsRef = useRef(new Set());
  const recordingRequestRef = useRef(false);
  const mountedRef = useRef(true);

  const createAudioUrl = useCallback((blob) => {
    const url = URL.createObjectURL(blob);
    audioUrlsRef.current.add(url);
    return url;
  }, []);

  const releaseAudioUrl = useCallback((url) => {
    if (!url) return;

    URL.revokeObjectURL(url);
    audioUrlsRef.current.delete(url);
  }, []);

  const stopMediaStream = useCallback(() => {
    mediaStreamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    mediaStreamRef.current = null;
  }, []);

  const startRecording = useCallback(async () => {
    if (recordingRequestRef.current || mediaRecorderRef.current?.state === "recording") {
      return;
    }

    setAudioError("");

    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof window.MediaRecorder === "undefined"
    ) {
      setAudioError(
        "O seu navegador não suporta a gravação de mensagens de áudio."
      );
      return;
    }

    recordingRequestRef.current = true;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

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
        if (event.data?.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        audioChunksRef.current = [];

        stopMediaStream();

        if (!mountedRef.current) return;

        setIsRecording(false);

        if (cancelRecordingRef.current) {
          cancelRecordingRef.current = false;
          return;
        }

        if (!blob.size) {
          setAudioError(
            "Não foi possível gravar o áudio. Tente novamente."
          );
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
        stopMediaStream();

        if (mountedRef.current) {
          setAudioError("Ocorreu um erro durante a gravação.");
          setIsRecording(false);
        }
      };

      recorder.start();

      if (mountedRef.current) {
        setIsRecording(true);
      }
    } catch (error) {
      stopMediaStream();

      if (!mountedRef.current) return;

      if (
        error.name === "NotAllowedError" ||
        error.name === "PermissionDeniedError"
      ) {
        setAudioError(
          "Permita o acesso ao microfone no navegador para gravar mensagens."
        );
      } else if (
        error.name === "NotFoundError" ||
        error.name === "DevicesNotFoundError"
      ) {
        setAudioError(
          "Não foi encontrado um microfone disponível neste aparelho."
        );
      } else if (
        error.name === "NotReadableError" ||
        error.name === "TrackStartError"
      ) {
        setAudioError(
          "O microfone está a ser utilizado por outra aplicação."
        );
      } else {
        setAudioError(
          "Não foi possível aceder ao microfone. Verifique o dispositivo e tente novamente."
        );
      }
    } finally {
      recordingRequestRef.current = false;
    }
  }, [createAudioUrl, stopMediaStream]);

  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === "recording") {
      recorder.stop();
    }
  }, []);

  const cancelRecording = useCallback(() => {
    cancelRecordingRef.current = true;

    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === "recording") {
      recorder.stop();
    }

    stopMediaStream();

    setIsRecording(false);
    setAudioError("");
  }, [stopMediaStream]);

  const discardAudio = useCallback(() => {
    if (audioDraft?.url) {
      releaseAudioUrl(audioDraft.url);
    }

    setAudioDraft(null);
    setAudioError("");
  }, [audioDraft, releaseAudioUrl]);

  // Transfere a pré-visualização para a mensagem enviada.
  // O URL permanece activo para reprodução da mensagem.
  const consumeAudioDraft = useCallback(() => {
    setAudioDraft(null);
    setAudioError("");
  }, []);

  const clearAudioError = useCallback(() => {
    setAudioError("");
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      const recorder = mediaRecorderRef.current;

      if (recorder && recorder.state !== "inactive") {
        recorder.ondataavailable = null;
        recorder.onstop = null;
        recorder.onerror = null;

        recorder.stop();
      }

      stopMediaStream();

      audioUrlsRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      audioUrlsRef.current.clear();
      audioChunksRef.current = [];
    };
  }, [stopMediaStream]);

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
