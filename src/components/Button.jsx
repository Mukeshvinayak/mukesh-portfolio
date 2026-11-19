function Button({
  children,
  variant = "primary",
  href,
  onClick,
  download,
  className = ""
}) {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 cursor-pointer";

  const variants = {
    primary: "bg-purple-600 text-white hover:bg-purple-700",
    secondary: "border border-white/20 text-white hover:bg-white/10"
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        data-magnetic
        className={styles}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-magnetic
      className={styles}
    >
      {children}
    </button>
  );
}

export default Button;