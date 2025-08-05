import { useState, type HTMLAttributes } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import type { HeadingData } from "../SectionHeader/SectionHeader";
import styles from "./PricingSection.module.scss";
import ToggleButtons from "../ToggleButtons/ToggleButtons";
import type { PriceCardData } from "../PriceCard/PriceCard";
import PriceCard from "../PriceCard/PriceCard";

function PricingSection({ ...props }: HTMLAttributes<HTMLElement>) {
  const headingData: HeadingData = {
    caption: "Pricing Tiers",
    heading: "Fit for all your needs",
    subheading:
      "Pick the plan that suits you today and step up as your demands grow - our flexible options have your journey mapped out.",
  };

  const plansData: PriceCardData[] = [
    {
      heading: "Basic Plan",
      subheading: "Access to a curated selection of abstract images",
      priceMonthly: "$9.99",
      priceAnnually: "$99.99",
      services: [
        "Standard quality images",
        "Limited to personal use",
        "Email support",
      ],
    },
    {
      heading: "Standard Plan",
      subheading: "Next-level Integrations, priced economically",
      priceMonthly: "$19.99",
      priceAnnually: "$199.99",
      services: [
        "Expanded library with more diverse abstract images",
        "High-resolution images available",
        "Suitable for commercial use",
        "Priority email support",
        "Advanced analytics",
      ],
    },
    {
      heading: "Premium Plan",
      subheading: "Experience limitless living for power users",
      priceMonthly: "$29.99",
      priceAnnually: "$299.99",
      services: [
        "Full access to the entire image library, including exclusive content",
        "Highest quality images, including premium collections",
        "Commercial and resale rights",
        "Dedicated customer support line",
        "24/7 support response time",
        "Advanced analytics and insights",
      ],
    },
  ];

  const [plan, setPlan] = useState<"monthly" | "annually">("monthly"); // sets the toggle state

  return (
    <section className={styles.sectionWrapper} {...props}>
      <div className={styles.header}>
        <SectionHeader
          headingData={headingData}
          captionVisibility="visible"
        ></SectionHeader>
        <ToggleButtons plan={plan} onClick={setPlan}></ToggleButtons>
      </div>
      <div className={styles.cardsWrapper}>
        {plansData.map((item, index) => {
          return (
            <PriceCard
              cardData={item}
              type={index === 1 ? "primary" : "secondary"}
              plan={plan}
              key={item.heading}
            ></PriceCard>
          );
        })}
      </div>
    </section>
  );
}

export default PricingSection;
