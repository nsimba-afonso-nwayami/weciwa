import AudioCallStage from "./AudioCallStage";
import VideoCallStage from "./VideoCallStage";

export default function CallInterface({
  call,
  participantName,
  participantInitials = "",
  participantIcon,
}) {
  if (!call?.callType) return null;

  const participantProps = {
    call,
    participantName,
    participantInitials,
    participantIcon,
  };

  if (call.callType === "video") {
    return <VideoCallStage {...participantProps} />;
  }

  if (call.callType === "audio") {
    return <AudioCallStage {...participantProps} />;
  }

  return null;
}
