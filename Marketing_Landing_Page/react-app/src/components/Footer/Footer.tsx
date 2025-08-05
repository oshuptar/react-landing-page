import NavBar from "../NavBar/NavBar";
import styles from "./Foooter.module.scss";
import Image from "../Image/Image";

function Footer() {
  const iconLinks = [
    {
      icon: "youtube-icon.svg",
      text: "youtube icon",
      href: "",
    },
    {
      icon: "instagram-icon.svg",
      text: "instagram icon",
      href: "",
    },
    {
      icon: "facebook-icon.svg",
      text: "facebook icon",
      href: "",
    },
    {
      icon: "github-icon.svg",
      text: "github icon",
      href: "",
    },
    {
      icon: "x-icon.svg",
      text: "x icon",
      href: "",
    },
  ];
  return (
    <footer className={styles.footerSection}>
      <NavBar type="footer"></NavBar>
      <div className={styles.findUsSection}>
        <div className={styles.links}>
          {iconLinks.map((item) => (
            <a href={item.href}>
              <Image source={"/icons/" + item.icon} text={item.text}></Image>
            </a>
          ))}
        </div>
        <p className={styles.license}>
          © 2024 Abstractly, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
