type ButtonProps = {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
};

function Button({
  label,
  onClick,
  variant = "primary",
  disabled = false
}: ButtonProps) {
  return (
    <button
      className={btn ${variant}}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default Button;
