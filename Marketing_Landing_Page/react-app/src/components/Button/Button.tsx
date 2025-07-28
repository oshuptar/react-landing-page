import type { ButtonProps } from "./Buttons.props";
import cn from "classnames";
import styles from "./Button.module.scss";

function Button({
  size,
  isPrimary = true,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(styles["button"], className, {
        [styles["small"]]: size === "small",
        [styles["large"]]: size === "large",
        [styles["primary"]]: isPrimary,
        [styles["secondary"]]: !isPrimary,
      })}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
