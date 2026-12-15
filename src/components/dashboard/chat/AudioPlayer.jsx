export default function AudioPlayer({
  src,
  className = "",
  controls = true,
}) {
  if (!src) return null;

  return (
    <audio
      controls={controls}
      preload="metadata"
      src={src}
      className={`h-9 w-full min-w-0 ${className}`}
    />
  );
}
