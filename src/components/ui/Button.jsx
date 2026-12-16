export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-orange-primary text-white hover:bg-orange-dark",

    secondary:
      "bg-text text-white hover:bg-black dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",

    outline:
      "border border-orange-primary text-orange-dark hover:bg-orange-primary hover:text-white dark:text-orange-primary dark:hover:text-white",

    light:
      "bg-white text-text hover:bg-background dark:hover:bg-gray-700",

    "light-outline":
      "border border-white/60 text-white hover:bg-white hover:text-text",

    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2
        cursor-pointer rounded-lg font-semibold
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-orange-primary/30
        disabled:pointer-events-none disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {isLoading && (
        <i className="fas fa-spinner fa-spin" aria-hidden="true" />
      )}

      {children}
    </button>
  );
}
