import Image from "../Image/Image";
import cn from "classnames";
import styles from "./FeatureCard.module.scss";

export interface FeatureCardProps {
  iconSource: string;
  heading: string;
  text: string;
  displayDirection: "column" | "row" | undefined;
}

function FeatureCard({
  iconSource,
  heading,
  text,
  displayDirection,
}: FeatureCardProps) {
  return (
    <div
      className={cn({
        [styles.rowFlex]: displayDirection === "row",
        [styles.columnFlex]: displayDirection === "column",
      })}
    >
      <div className={styles.iconWrapper}>
        <Image source={iconSource} text=""></Image>
      </div>
      <div
        className={cn(styles.rowCaption, {
          [styles.columnCaption]: displayDirection === "column",
        })}
      >
        <h4
          className={cn(styles.title, {
            [styles.bold]: displayDirection === "column",
          })}
        >
          {heading}
        </h4>
        <p
          className={cn(styles.paragraph, {
            [styles.centered]: displayDirection === "column",
          })}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;
