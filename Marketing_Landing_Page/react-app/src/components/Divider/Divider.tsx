import styles from "./Divider.module.scss";
import Image from "../Image/Image";

function Divider() {
  return (
    <div className={styles.dividerWrapper}>
      <Image
        source="/components/divider-component.svg"
        text="divider"
        className={styles.divider}
      ></Image>
    </div>
  );
}

export default Divider;
