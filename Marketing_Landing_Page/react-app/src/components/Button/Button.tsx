import type { HTMLAttributes } from "react";
import cn from "classnames";
import styles from "./Button.module.scss";

interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  size: "small" | "large";
  isPrimary?: boolean;
  children: string;
}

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
