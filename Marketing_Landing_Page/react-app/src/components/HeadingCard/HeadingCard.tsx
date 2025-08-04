import ActionButtons from "../ActionButtons/ActionButtons";
import styles from "./HeadingCard.module.scss";

function HeadingCard() {
  return (
    <section className={styles.headingCard}>
      <div className={styles.caption}>
        <h1 className={styles.heading}>Well crafted abstract images</h1>
        <p className={styles.subheading}>
          High quality abstract images for your projects, wallpaper and
          presentations.
        </p>
      </div>
      <ActionButtons size="large"></ActionButtons>
      <div className={styles.cardsWrapper}></div>
    </section>
  );
}

export default HeadingCard;
