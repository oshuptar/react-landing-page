import { useState, type HTMLAttributes } from "react";
import styles from "./Input.module.scss";
import Image from "../Image/Image";
import cn from "classnames";

export interface InputProps extends HTMLAttributes<HTMLInputElement> {
  type: string;
  hint: string;
  placeholder: string;
  errorMessage: string;
}

function Input({ type, hint, placeholder, errorMessage }: InputProps) {
  const [hintVisibility, setHintVisibility] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div>
      <div
        className={cn(styles.inputWrapper, {
          [styles.error]: error,
        })}
      >
        <input
          type={type}
          className={styles.input}
          placeholder={placeholder}
          aria-describedby="input-desc"
          onInvalid={() => {
            setError(true);
          }}
          onChange={() => {
            if (error) setError(false);
          }}
          onInvalidCapture={(e) => e.preventDefault()}
          required
        ></input>
        <Image
          source={error ? "/icons/error-info-icon.svg" : "/icons/info-icon.svg"}
          text="More Info"
          className={styles.infoIcon}
          onClick={() => setHintVisibility((state) => !state)}
        ></Image>
      </div>
      {hintVisibility ? (
        <p
          className={cn(styles.formNote, {
            [styles.error]: error,
          })}
          id="input-desc"
        >
          {error ? errorMessage : hint}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
