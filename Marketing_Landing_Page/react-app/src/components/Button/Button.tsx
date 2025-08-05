import type { ButtonHTMLAttributes } from "react";
import cn from "classnames";
import styles from "./Button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size: "small" | "large";
  buttonType: "primary" | "secondary" | "tertiary";
  children: string;
}

function Button({
  size,
  buttonType,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(styles.button, className, {
        [styles.small]: size === "small",
        [styles.large]: size === "large",
        [styles.primary]: buttonType === "primary",
        [styles.secondary]: buttonType === "secondary",
        [styles.tertiary]: buttonType === "tertiary",
      })}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
