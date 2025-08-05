import styles from "./PriceCard.module.scss";
import Button from "../Button/Button";
import Image from "../Image/Image";
import cn from "classnames";

export interface PriceCardData {
  heading: string;
  subheading: string;
  priceMonthly: string;
  priceAnnually: string;
  services: string[];
}

export interface PriceCardProps {
  type: "primary" | "secondary";
  plan: "monthly" | "annually";
  cardData: PriceCardData;
}

function PriceCard({ type, cardData, plan }: PriceCardProps) {
  return (
    <div
      className={cn(styles.cardWrapper, {
        [styles.primary]: type === "primary",
      })}
    >
      {type === "primary" ? (
        <div className={styles.label}>
          <h2 className={styles.labelHeader}>Most Popular</h2>
        </div>
      ) : null}
      <div className={styles.cardTitle}>
        <h3
          className={cn(styles.cardHeading, {
            [styles.primary]: type === "primary",
          })}
        >
          {cardData.heading}
        </h3>
        <p
          className={cn(styles.cardSubheading, {
            [styles.primary]: type === "primary",
          })}
        >
          {cardData.subheading}
        </p>
      </div>
      <div className={styles.priceWrapper}>
        <div className={styles.priceTag}>
          <p
            className={cn(styles.price, {
              [styles.primary]: type === "primary",
            })}
          >
            {plan === "monthly"
              ? cardData.priceMonthly
              : cardData.priceAnnually}
          </p>
          <p
            className={cn(styles.period, {
              [styles.primary]: type === "primary",
            })}
          >
            {plan === "monthly" ? "/ month" : "/ year"}
          </p>
        </div>
        <p
          className={cn(styles.priceNote, {
            [styles.primary]: type === "primary",
          })}
        >
          {plan === "monthly" ? "Billed monthly" : "Billed annually"}
        </p>
      </div>
      <div className={styles.serviceSection}>
        <ul className={styles.serviceList}>
          {cardData.services.map((item) => (
            <li key={item}>
              <div
                className={cn(styles.service, {
                  [styles.primary]: type === "primary",
                })}
              >
                <Image source={"/icons/list-bullet-icon.svg"} text=""></Image>
                <p className={styles.serviceInfo}>{item}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {type === "primary" ? (
        <div className={styles.buttonWrapper}>
          <Button
            buttonType="primary"
            size="small"
            className={cn(styles.button, styles.primary)}
          >
            Buy Now
          </Button>
        </div>
      ) : (
        <Button
          buttonType="secondary"
          size="small"
          className={cn(styles.button)}
        >
          Buy Now
        </Button>
      )}
    </div>
  );
}

export default PriceCard;
