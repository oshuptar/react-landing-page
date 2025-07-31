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
    <section className={styles.sectionWrapper}>
      <div className={styles.header}>
        <div className={styles.title}>
          <p className={styles.topHeading}>{headingData.caption}</p>
          <h3 className={styles.heading}>{headingData.heading}</h3>
        </div>
        <p className={styles.subHeading}>{headingData.subheading}</p>
      </div>
      <div
        className={cn({
          [styles.grid]: type === "grid-feature",
          [styles.flex]: type === "image-feature",
          [styles.reversed]: isReversed,
        })}
      >
        {type === "image-feature" && (
          <>
            <div className={cn(styles.cardsWrapper)}>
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
            <div className={styles.imageWrapper}>
              <Image
                source={imageData?.source ?? ""}
                text={imageData?.text ?? ""}
                className={styles.resizableImage}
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
