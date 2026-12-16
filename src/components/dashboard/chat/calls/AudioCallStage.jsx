import { formatCallDuration } from "../../../../hooks/useMediaCall";

export default function AudioCallStage({
  call,
  participantName,
  participantInitials = "",
  participantIcon,
}) {
  const { callDuration } = call;

  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center bg-white px-6 dark:bg-[#171717]">
      <div className="flex h-32 w-32 items-center justify-center rounded-full border border-orange-primary/20 bg-orange-primary/10 text-4xl font-semibold text-orange-dark dark:border-orange-primary/30 dark:bg-orange-primary/15 dark:text-orange-primary sm:h-40 sm:w-40 sm:text-5xl">
        {participantInitials ? (
          participantInitials
        ) : (
          <i className={`fas ${participantIcon || "fa-user"}`} />
        )}
      </div>

      <h2 className="mt-8 text-xl font-semibold text-text dark:text-[#F5F5F5]">
        {participantName}
      </h2>

      <p className="mt-2 text-sm text-gray-500 dark:text-[#B0B0B0]">
        Chamada de voz
      </p>

      <p className="mt-6 text-sm font-semibold tabular-nums text-text dark:text-[#F5F5F5]">
        {formatCallDuration(callDuration)}
      </p>

      <p className="mt-5 text-xs text-gray-400 dark:text-[#929292]">
        Interface de demonstração
      </p>
    </div>
  );
}
