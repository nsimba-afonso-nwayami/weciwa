export default function Textarea({
  label,
  name,
  placeholder = "",
  rows = 5,
  register,
  error,
  helperText,
  className = "",
  ...props
}) {
  const textareaId = props.id || name;
  const errorMessage =
    typeof error === "string" ? error : error?.message;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 block text-sm font-medium text-text"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        name={name}
        rows={rows}
        placeholder={placeholder}
        {...(register && name ? register(name) : {})}
        aria-invalid={!!errorMessage}
        aria-describedby={
          errorMessage
            ? `${textareaId}-error`
            : helperText
              ? `${textareaId}-helper`
              : undefined
        }
        className={`
          w-full resize-none rounded-lg border bg-white
          px-4 py-3 text-sm text-text outline-none
          transition-colors duration-300
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:ring-2
          ${
            errorMessage
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
              : "border-gray-200 focus:border-orange-primary focus:ring-orange-primary/10 dark:border-gray-600 dark:focus:border-orange-primary"
          }
          ${className}
        `}
        {...props}
      />

      {errorMessage && (
        <p
          id={`${textareaId}-error`}
          role="alert"
          className="mt-2 text-xs text-red-600 dark:text-red-400"
        >
          {errorMessage}
        </p>
      )}

      {!errorMessage && helperText && (
        <p
          id={`${textareaId}-helper`}
          className="mt-2 text-xs text-gray-500 dark:text-gray-400"
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
