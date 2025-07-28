import type { ActionButtonsProps } from "./ActionButtons.props";
import Button from "../Button/Button";
import styles from "./ActionButtons.module.scss";
import cn from "classnames";

function ActionButtons({ size }: ActionButtonsProps) {
  return (
    <div
      className={cn(styles["action-buttons"], {
        [styles["small"]]: size === "small",
        [styles["large"]]: size === "large",
      })}
    >
      <Button isPrimary={false} size={size}>
        {"Learn More"}
      </Button>
      <Button size={size}>{"See Pricing"}</Button>
    </div>
  );
}

export default ActionButtons;
