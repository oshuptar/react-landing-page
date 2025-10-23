import styles from "./Header.module.scss";
import NavBar from "../../components/NavBar/NavBar";
import Logo from "../../components/Logo/Logo";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import Image from "../Image/Image";
import { useState, type MouseEventHandler } from "react";

function Header() {
  const [visibility, setVisibility] = useState(true);

  const handleClick = () => {
    setVisibility((state) => !state);
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <Logo></Logo>

        <NavBar type="header"></NavBar>
        <ActionButtons size="small"></ActionButtons>

        <button onClick={handleClick} className={styles.hamburgerButton}>
          <Image
            source="/icons/hamburger-icon.svg"
            text="hamburger list icon"
          ></Image>
        </button>
      </div>
    </header>
  );
}

export default Header;
