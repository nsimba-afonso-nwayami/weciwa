export default function Select({
  label,
  name,
  options = [],
  placeholder = "Selecione uma opção",
  register,
  error,
  helperText,
  size = "md",
  className = "",
  defaultValue = "",
  ...props
}) {
  const selectId = props.id || name;
  const errorMessage =
    typeof error === "string" ? error : error?.message;

  const sizeClasses = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-3 text-sm",
    lg: "px-5 py-4 text-base",
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-2 block text-sm font-medium text-text"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        name={name}
        defaultValue={defaultValue}
        {...(register && name ? register(name) : {})}
        aria-invalid={!!errorMessage}
        aria-describedby={
          errorMessage
            ? `${selectId}-error`
            : helperText
              ? `${selectId}-helper`
              : undefined
        }
        className={`
          w-full cursor-pointer rounded-lg border bg-white
          ${sizeClasses[size] || sizeClasses.md}
          text-text outline-none
          transition-colors duration-300
          focus:ring-2
          ${
            errorMessage
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
              : "border-gray-200 focus:border-orange-primary focus:ring-orange-primary/10 dark:border-gray-600 dark:focus:border-orange-primary"
          }
          ${className}
        `}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>

      {errorMessage && (
        <p
          id={`${selectId}-error`}
          role="alert"
          className="mt-2 text-xs text-red-600 dark:text-red-400"
        >
          {errorMessage}
        </p>
      )}

      {!errorMessage && helperText && (
        <p
          id={`${selectId}-helper`}
          className="mt-2 text-xs text-gray-500 dark:text-gray-400"
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
