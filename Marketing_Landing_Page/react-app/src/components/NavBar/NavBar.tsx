import type { HTMLAttributes } from "react";
import styles from "./NavBar.module.scss";
import cn from "classnames";

interface NavItem {
  label: string;
  ref: string;
}

interface NavBarProps extends HTMLAttributes<HTMLElement> {
  type: "header" | "footer";
}

function NavBar({ type, ...props }: NavBarProps) {
  const headerLinks: NavItem[] = [
    { label: "Home", ref: "#" },
    { label: "Features", ref: "#features" },
    { label: "Pricing", ref: "#pricing" },
    { label: "About Us", ref: "#aboutUs" },
    { label: "Contact", ref: "#contact" },
  ];

  const [_, ...footerLinks] = headerLinks;

  const links = type === "header" ? headerLinks : footerLinks;

  return (
    <nav
      className={cn(styles.navBar, {
        [styles.footer]: type === "footer",
        [styles.header]: type === "header",
      })}
      {...props}
    >
      {links.map((item) => (
        <a
          key={item.label}
          href={item.ref}
          className={cn(styles.link, {
            [styles.footer]: type === "footer",
            [styles.header]: type === "header",
          })}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export default NavBar;
