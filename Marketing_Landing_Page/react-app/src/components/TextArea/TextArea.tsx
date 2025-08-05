import { useState, type HTMLAttributes } from "react";
import styles from "./TextArea.module.scss";
import cn from "classnames";

interface TextAreaProps extends HTMLAttributes<HTMLElement> {
  placeholder: string;
  charLimit: number;
  rowNumber: number;
}

function TextArea({ placeholder, charLimit, rowNumber }: TextAreaProps) {
  const [error, setError] = useState(false);
  const [charCounter, setCounter] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string>("");

  return (
    <div>
      <div className={styles.textAreaWrapper}>
        <textarea
          className={cn(styles.textArea, {
            [styles.error]: error,
          })}
          placeholder={placeholder}
          onInvalid={(e) => {
            e.preventDefault();
            setError(true);
          }}
          onChange={(e) => {
            if (e.target.textLength > charLimit) {
              e.target.setCustomValidity("invalid");
              setError(true);
              setErrorMessage("character limit exceeded");
            } else if (e.target.validity) {
              setError(false);
              e.target.setCustomValidity("");
            }

            if (error && e.target.textLength <= charLimit) setError(false);
            setCounter(e.target.textLength);
          }}
          rows={rowNumber}
          required
        ></textarea>
      </div>
      <div
        className={cn(styles.counterWrapper, {
          [styles.error]: error,
        })}
      >
        {error ? <p className={styles.errorMessage}>{errorMessage}</p> : null}
        <p
          className={cn(styles.charCounter, {
            [styles.error]: error,
          })}
        >{`${charCounter}/${charLimit}`}</p>
      </div>
    </div>
  );
}

export default TextArea;
