import styles from "./Content.module.scss";
import type { ReactNode } from "react";

interface ContentProps {
  children: ReactNode;
}

function Content({ children }: ContentProps) {
  return <main className={styles.contentWrapper}>{children}</main>;
}

export default Content;
