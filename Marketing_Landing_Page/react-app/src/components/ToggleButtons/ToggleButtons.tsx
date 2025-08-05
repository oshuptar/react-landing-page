import Button from "../Button/Button";
import styles from "./ToggleButtons.module.scss";

export interface ToggleButtonsProps {
  plan: "monthly" | "annually";
  onClick: (plan: "monthly" | "annually") => void;
}

function ToggleButtons({ plan, onClick }: ToggleButtonsProps) {
  return (
    <div className={styles.buttonWrapper}>
      <Button
        size="small"
        buttonType={plan === "monthly" ? "secondary" : "tertiary"}
        onClick={() => {
          if (plan !== "monthly") onClick("monthly");
        }}
      >
        Monthly
      </Button>
      <Button
        size="small"
        buttonType={plan === "annually" ? "secondary" : "tertiary"}
        onClick={() => {
          if (plan !== "annually") onClick("annually");
        }}
      >
        Annually
      </Button>
    </div>
  );
}

export default ToggleButtons;
