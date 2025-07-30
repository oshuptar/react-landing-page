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
        [styles["row-flex"]]: displayDirection === "row",
        [styles["column-flex"]]: displayDirection === "column",
      })}
    >
      <div className={styles["icon-wrapper"]}>
        <Image source={iconSource} text=""></Image>
      </div>
      <div
        className={cn(styles["row-caption-style"], {
          [styles["column-caption-style"]]: displayDirection === "column",
        })}
      >
        <h4
          className={cn(styles["h4"], {
            [styles["h4-bold"]]: displayDirection === "column",
          })}
        >
          {heading}
        </h4>
        <p
          className={cn(styles["p"], {
            [styles["p-centered"]]: displayDirection === "column",
          })}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;
