import styles from "./HeroSection.module.scss";
import Image from "../../components/Image/Image";
import HeadingCard from "../../components/HeadingCard/HeadingCard";

function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <HeadingCard></HeadingCard>
      <div className={styles.imageWrapper}>
        <Image
          source="/photos/hero-photo.jpg"
          text="Hero image"
          className={styles.resizableImage}
        ></Image>
      </div>
    </section>
  );
}

export default HeroSection;
