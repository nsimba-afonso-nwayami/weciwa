import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function ButtonLink({
  children,
  href = "/",
  variant = "primary",
  size = "md",
  fullWidth = false,
  hash = false,
  smooth = true,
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
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-lg font-semibold
    transition-all duration-300
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `;

  if (hash) {
    return (
      <HashLink
        to={href}
        smooth={smooth}
        className={classes}
        {...props}
      >
        {children}
      </HashLink>
    );
  }

  return (
    <Link to={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
