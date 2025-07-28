import type { NavBarProps } from "./NavBar.props";
import styles from "./NavBar.module.scss";

function NavBar({ children, ...props }: NavBarProps) {
  return (
    <nav {...props} className={styles.nav}>
      {children}
    </nav>
  );
}

export default NavBar;
