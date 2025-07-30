import type { ReactNode } from "react";
import styles from "./Content.module.scss";

interface ContentProps {
  children: ReactNode;
}

function Content({ children }: ContentProps) {
  return <main className={styles["content"]}>{children}</main>;
}

export default Content;
