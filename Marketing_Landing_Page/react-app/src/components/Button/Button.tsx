import type { HTMLAttributes } from "react";
import cn from "classnames";
import styles from "./Button.module.scss";

interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  size: "small" | "large";
  type: "primary" | "secondary" | "tertiary";
  children: string;
}

function Button({ size, type, className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(styles.button, className, {
        [styles.small]: size === "small",
        [styles.large]: size === "large",
        [styles.primary]: type === "primary",
        [styles.secondary]: type === "secondary",
        [styles.tertiary]: type === "tertiary",
      })}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
