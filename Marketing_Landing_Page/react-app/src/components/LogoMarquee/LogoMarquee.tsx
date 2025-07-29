import Image from "../Image/Image";
import type { LogoMarqueeProps } from "./LogoMarquee.props";
import styles from "./LogoMarquee.module.scss";

function LogoMarquee({ text }: LogoMarqueeProps) {
  let list = [
    { src: "AirCar.svg", alt: "Air Car Logo" },
    { src: "BitterFly.svg", alt: "BitterFly Logo" },
    { src: "Diamond.svg", alt: "Diamond Logo" },
    { src: "MakroHard.svg", alt: "Makro Hard Logo" },
    { src: "Robinwood.svg", alt: "Robinwood Logo" },
    { src: "Swapdo.svg", alt: "Swapdo Logo" },
    { src: "WanNain.svg", alt: "Wan Nain Logo" },
    { src: "Wirang.svg", alt: "Wirang Logo" },
  ];

  list = [...list, ...list];
  return (
    <section className={styles["logo-marquee"]}>
      <p className={styles["heading"]}>{text}</p>
      <div className={styles["logo-wrapper"]}>
        <div className={styles["logo-section"]}>
          {list.map((item) => (
            <Image source={item.src} text={item.alt} key={item.alt}></Image>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoMarquee;
