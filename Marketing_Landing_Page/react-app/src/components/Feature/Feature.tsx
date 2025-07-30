import FeatureCard from "../FeatureCard/FeatureCard";
import type { FeatureCardProps } from "../FeatureCard/FeatureCard";
import styles from "./Feature.module.scss";
import cn from "classnames";
import Image from "../Image/Image";
import type { ImageProps } from "../Image/Image";

export interface HeadingData {
  caption: string;
  heading: string;
  subheading: string;
}

export interface FeatureProps {
  type: "grid-feature" | "image-feature";
  isReversed: boolean;
  headingData: HeadingData;
  cards: FeatureCardProps[];
  imageData?: ImageProps;
}

function Feature({
  type,
  isReversed,
  imageData,
  headingData,
  cards,
}: FeatureProps) {
  return (
    <section className={styles["feature-section-wrapper"]}>
      <div className={styles["heading-style"]}>
        <div className={styles["top-heading-style"]}>
          <p className={styles["p-top-heading"]}>{headingData.caption}</p>
          <h3 className={styles["h3"]}>{headingData.heading}</h3>
        </div>
        <p className={styles["p-subheading"]}>{headingData.subheading}</p>
      </div>
      <div
        className={cn({
          [styles["grid-style"]]: type === "grid-feature",
          [styles["flex-style"]]: type === "image-feature",
          [styles["flex-reversed"]]: isReversed,
        })}
      >
        {type === "image-feature" && (
          <>
            <div
              className={cn(styles["feature-wrapper"], {
                [styles["feature-wrapper-width-constraint"]]:
                  type === "image-feature",
              })}
            >
              {cards?.map((item, index) => (
                <FeatureCard
                  key={index}
                  iconSource={item.iconSource}
                  heading={item.heading}
                  text={item.text}
                  displayDirection={"row"}
                ></FeatureCard>
              ))}
            </div>
            <div className={styles["image-wrapper"]}>
              <Image
                source={imageData?.source ?? ""}
                text={imageData?.text ?? ""}
                className={styles["resizable-image"]}
              ></Image>
            </div>
          </>
        )}

        {type === "grid-feature" && (
          <>
            {cards?.map((item, index) => (
              <FeatureCard
                key={index}
                iconSource={item.iconSource}
                heading={item.heading}
                text={item.text}
                displayDirection={"column"}
              ></FeatureCard>
            ))}
          </>
        )}
      </div>
    </section>
  );
}

export default Feature;
