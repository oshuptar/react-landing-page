import "./App.scss";
import "./scss/main.scss";
import Header from "./components/Header/Header";
import Content from "./components/Content/Content";
import HeroSection from "./components/HeroSection/HeroSection";
import LogoMarquee from "./components/LogoMarquee/LogoMarquee";
import Footer from "./components/Footer/Footer";
import Feature from "./components/Feature/Feature";
import { feature1, feature2, feature3 } from "./data/FeatureData";
import { questions } from "./data/FaqData";
import PricingSection from "./components/PricingSection/PricingSection";
import FaqSection from "./components/FaqSection/FaqSection";
import NewsettlerSection from "./components/NewsettlerSection/NewsettlerSection";
import ContactSection from "./components/ContactSection/ContactSection";

function App() {
  return (
    <>
      <Header></Header>
      <Content>
        <HeroSection></HeroSection>
        <LogoMarquee></LogoMarquee>
        <Feature
          id="features"
          type={feature1.type}
          isReversed={feature1.isReversed}
          headingData={feature1.headingData}
          cards={feature1.cards}
        ></Feature>
        <Feature
          type={feature2.type}
          isReversed={feature2.isReversed}
          headingData={feature2.headingData}
          cards={feature2.cards}
          imageData={feature2.imageData}
        ></Feature>
        <Feature
          type={feature3.type}
          isReversed={feature3.isReversed}
          headingData={feature3.headingData}
          cards={feature3.cards}
          imageData={feature3.imageData}
        ></Feature>
        <PricingSection id="pricing"></PricingSection>
        <FaqSection questions={questions}></FaqSection>
        <NewsettlerSection id="aboutUs"></NewsettlerSection>
        <ContactSection id="contact"></ContactSection>
        <Footer></Footer>
      </Content>
    </>
  );
}

export default App;
