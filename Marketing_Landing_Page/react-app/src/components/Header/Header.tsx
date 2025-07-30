import styles from "./Header.module.scss";
import NavBar from "../../components/NavBar/NavBar";
import Logo from "../../components/Logo/Logo";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles["header-content"]}>
        <Logo></Logo>
        <NavBar></NavBar>
        <ActionButtons size="small"></ActionButtons>
      </div>
    </header>
  );
}

export default Header;
