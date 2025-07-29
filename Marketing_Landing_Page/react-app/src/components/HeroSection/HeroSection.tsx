import type { HeroSectionProps } from "./HeroSection.props";
import styles from "./HeroSection.module.scss";

function HeroSection({ children }: HeroSectionProps) {
  return <section className={styles["hero-section"]}>{children}</section>;
}

export default HeroSection;
