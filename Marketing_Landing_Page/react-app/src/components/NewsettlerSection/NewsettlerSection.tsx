import styles from "./NewsettlerSection.module.scss";
import Image from "../Image/Image";
import Button from "../Button/Button";
import Input from "../Input/Input";
import type { HTMLAttributes } from "react";

function NewsettlerSection({ ...props }: HTMLAttributes<HTMLElement>) {
  const services = [
    {
      serviceInfo: "Exclusive access to new abstract images and collections",
      serviceId: "id_1",
    },
    {
      serviceInfo: "Unlock special promotions only for subscribers",
      serviceId: "id_2",
    },
    {
      serviceInfo: "Regular doses of artistic inspiration",
      serviceId: "id_3",
    },
  ];

  return (
    <section className={styles.sectionWrapper} {...props}>
      <div className={styles.infoSection}>
        <div className={styles.header}>
          <h3 className={styles.heading}>
            Get the finest curated abstracts delivered weekly to your inbox
          </h3>
          <ul className={styles.serviceList}>
            {services.map((item) => (
              <li key={item.serviceId}>
                <div className={styles.serviceWrapper}>
                  <Image
                    source="/icons/list-bullet-icon.svg"
                    text="list bullet"
                  ></Image>
                  <p className={styles.serviceInfo}>{item.serviceInfo}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.formWrapper}>
          <form className={styles.form} action="/submit">
            <Input
              type="email"
              placeholder="Enter your email"
              hint="We only send you the best! No spam."
              errorMessage="Enter a valid email address"
            ></Input>
            <Button
              size="small"
              buttonType="primary"
              className={styles.button}
              type="submit"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      <div className={styles.imageWrapper}>
        <Image
          source="/photos/newsettler.jpg"
          text="decorative photo"
          className={styles.resizableImage}
        ></Image>
      </div>
    </section>
  );
}

export default NewsettlerSection;
