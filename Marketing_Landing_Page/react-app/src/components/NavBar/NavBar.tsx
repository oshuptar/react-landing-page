import styles from "./NavBar.module.scss";
import cn from "classnames";

interface NavItem {
  label: string;
  ref: string;
}

function NavBar() {
  const links: NavItem[] = [
    { label: "Home", ref: "#" },
    { label: "Features", ref: "#" },
    { label: "Pricing", ref: "#" },
    { label: "About Us", ref: "#" },
    { label: "Contact", ref: "#" },
  ];

  return (
    <nav className={cn(styles.navBar)}>
      {links.map((item) => (
        <a key={item.label} href={item.ref} className={styles.link}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export default NavBar;
