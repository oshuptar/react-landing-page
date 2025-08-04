import styles from "./QuestionCard.module.scss";
import Image from "../Image/Image";
import { useState } from "react";
import cn from "classnames";

export interface QuestionCardData {
  question: string;
  answer: string;
}

export interface QuestionCardProps {
  cardData: QuestionCardData;
}

function QuestionCard({ cardData }: QuestionCardProps) {
  const [state, setState] = useState<"expanded" | "closed">("closed");
  return (
    <div
      className={cn(styles.cardWrapper, {
        [styles.expanded]: state === "expanded",
      })}
    >
      <div className={styles.info}>
        <h3 className={styles.question}>{cardData.question}</h3>
        {state === "expanded" ? (
          <p className={styles.answer}>{cardData.answer}</p>
        ) : null}
      </div>
      <Image
        source="/icons/expand-icon.svg"
        text="expand icon"
        onClick={() =>
          setState((state) => (state === "expanded" ? "closed" : "expanded"))
        }
      ></Image>
    </div>
  );
}

export default QuestionCard;
