import "./App.scss";
import "./scss/main.scss";
import Header from "./components/Header/Header";
import NavBar from "./components/NavBar/NavBar";
import Logo from "./components/Logo/Logo";
import type { NavItem } from "./components/NavBar/NavBar.props";
import ActionButtons from "./components/ActionButtons/ActionButtons";
import Content from "./components/Content/Content";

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
        <main></main>
        <footer></footer>
      </Content>
    </>
  );
}

export default App;
