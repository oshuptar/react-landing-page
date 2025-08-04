import Image from "../Image/Image";
import styles from "./LogoMarquee.module.scss";

function LogoMarquee() {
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

  const text = "Used by teams that you love";

  list = [...list, ...list];
  return (
    <section className={styles.logoMarquee}>
      <p className={styles.heading}>{text}</p>
      <div className={styles.logoWrapper}>
        <div className={styles.logoSection}>
          {list.map((item, index) => (
            <Image source={item.src} text={item.alt} key={index}></Image>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoMarquee;
