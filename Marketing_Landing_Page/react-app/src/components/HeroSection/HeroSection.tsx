import styles from "./HeroSection.module.scss";
import Image from "../../components/Image/Image";
import HeadingCard from "../../components/HeadingCard/HeadingCard";

function HeroSection() {
  return (
    <section className={styles["hero-section"]}>
      <HeadingCard></HeadingCard>
      <div className={styles["image-wrapper"]}>
        <Image
          source="/photos/hero-photo.jpg"
          text="Hero image"
          className={styles["resizable-image"]}
        ></Image>
      </div>
    </section>
  );
}

export default HeroSection;
