export default function Input({
  label,
  name,
  type = "text",
  placeholder = "",
  register,
  error,
  helperText,
  className = "",
  ...props
}) {
  const inputId = props.id || name;
  const errorMessage =
    typeof error === "string" ? error : error?.message;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-text"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        name={name}
        placeholder={placeholder}
        {...(register && name ? register(name) : {})}
        aria-invalid={!!errorMessage}
        aria-describedby={
          errorMessage
            ? `${inputId}-error`
            : helperText
              ? `${inputId}-helper`
              : undefined
        }
        className={`
          w-full rounded-lg border bg-white px-4 py-3
          text-sm text-text outline-none
          transition-all duration-300
          placeholder:text-gray-400
          focus:ring-2
          ${
            errorMessage
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
              : "border-gray-200 focus:border-orange-primary focus:ring-orange-primary/10"
          }
          ${className}
        `}
        {...props}
      />

      {errorMessage && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="mt-2 text-xs text-red-600"
        >
          {errorMessage}
        </p>
      )}

      {!errorMessage && helperText && (
        <p
          id={`${inputId}-helper`}
          className="mt-2 text-xs text-gray-500"
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
