import Button from "../Button/Button";
import styles from "./ActionButtons.module.scss";
import cn from "classnames";

interface ActionButtonsProps {
  size: "large" | "small";
}

function ActionButtons({ size }: ActionButtonsProps) {
  return (
    <div
      className={cn(styles.actionButtons, {
        [styles.small]: size === "small",
        [styles.large]: size === "large",
      })}
    >
      <Button buttonType="secondary" size={size}>
        {"Learn More"}
      </Button>
      <Button size={size} buttonType="primary">
        {"See Pricing"}
      </Button>
    </div>
  );
}

export default ActionButtons;
