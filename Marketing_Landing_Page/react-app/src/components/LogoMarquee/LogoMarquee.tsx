import Image from "../Image/Image";
import styles from "./LogoMarquee.module.scss";

interface LogoMarqueeProps {
  text: string;
}

function LogoMarquee({ text }: LogoMarqueeProps) {
  let list = [
    { src: "/logos/air-car.svg", alt: "Air Car Logo" },
    { src: "/logos/bitter-fly.svg", alt: "BitterFly Logo" },
    { src: "/logos/diamond.svg", alt: "Diamond Logo" },
    { src: "/logos/makro-hard.svg", alt: "Makro Hard Logo" },
    { src: "/logos/robinwood.svg", alt: "Robinwood Logo" },
    { src: "/logos/swapdo.svg", alt: "Swapdo Logo" },
    { src: "/logos/wan-nain.svg", alt: "Wan Nain Logo" },
    { src: "/logos/wirang.svg", alt: "Wirang Logo" },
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
