import "./App.scss";
import "./scss/main.scss";
import Header from "./components/Header/Header";
import NavBar from "./components/NavBar/NavBar";
import Logo from "./components/Logo/Logo";
import type { NavItem } from "./components/NavBar/NavBar.props";
import ActionButtons from "./components/ActionButtons/ActionButtons";
import Content from "./components/Content/Content";
import HeroSection from "./components/HeroSection/HeroSection";
import Image from "./components/Image/Image";
import HeadingCard from "./components/HeadingCard/HeadingCard";
import LogoMarquee from "./components/LogoMarquee/LogoMarquee";

function App() {
  const links: NavItem[] = [
    { label: "Home", ref: "#" },
    { label: "Features", ref: "#" },
    { label: "Pricing", ref: "#" },
    { label: "About Us", ref: "#" },
    { label: "Contact", ref: "#" },
  ];

  return (
    <>
      <Header>
        <div className="header-content">
          <Logo></Logo>
          <NavBar>
            {links.map((item) => (
              <a key={item.label} href={item.ref}>
                {item.label}
              </a>
            ))}
          </NavBar>
          <ActionButtons size="small"></ActionButtons>
        </div>
      </Header>
      <Content>
        <HeroSection>
          <HeadingCard></HeadingCard>
          <Image
            source="./public/Hero.jpg"
            text="Hero image"
            className="resizable-image"
          ></Image>
        </HeroSection>
        <LogoMarquee text="Used by teams that you love"></LogoMarquee>
        <footer></footer>
      </Content>
    </>
  );
}

export default App;
