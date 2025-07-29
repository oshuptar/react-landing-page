import type { ContentProps } from "./Content.props";
import styles from "./Content.module.scss";

function Content({ children }: ContentProps) {
  return <main className={styles["content"]}>{children}</main>;
}

export default Content;
