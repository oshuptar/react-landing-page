import SectionHeader, {
  type HeadingData,
} from "../SectionHeader/SectionHeader";
import type { QuestionCardData } from "../QuestionCard/QuestionCard";
import QuestionCard from "../QuestionCard/QuestionCard";
import Divider from "../Divider/Divider";
import Button from "../Button/Button";
import styles from "./FaqSection.module.scss";

export interface FaqSectionProps {
  questions: QuestionCardData[];
}

function FaqSection({ questions }: FaqSectionProps) {
  const headingData: HeadingData = {
    heading: "Frequently asked questions",
    subheading: "Choose any questions you need",
  };
  return (
    <section className={styles.sectionWrapper}>
      <SectionHeader
        captionVisibility="invisible"
        headingData={headingData}
      ></SectionHeader>
      <div className={styles.questionsWrapper}>
        {questions.map((item, index) => (
          <>
            <QuestionCard key={item.question} cardData={item}></QuestionCard>
            {index !== questions.length - 1 ? <Divider></Divider> : null}
          </>
        ))}
        <div className={styles.contactPrompt}>
          <div className={styles.header}>
            <h3 className={styles.heading}>
              Can't find the answer you'are looking for?
            </h3>
            <p className={styles.subheading}>
              Reach out to our <a className={styles.link}>customer support</a>{" "}
              team
            </p>
          </div>
          <Button size="small" buttonType="primary" className={styles.button}>
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
