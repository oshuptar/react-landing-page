import type { HeaderProps } from "./Header.props";
import styles from "./Header.module.scss";

function Header({ children, ...props }: HeaderProps) {
  return (
    <header {...props} className={styles.header}>
      {children}
    </header>
  );
}

export default Header;
