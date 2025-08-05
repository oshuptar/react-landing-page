import styles from "./ContactSection.module.scss";
import Image from "../Image/Image";
import Button from "../Button/Button";
import Input from "../Input/Input";
import TextArea from "../TextArea/TextArea";
import type { HTMLAttributes } from "react";

interface ContactInfo {
  icon: string;
  info: string;
}

function ContactSection({ ...props }: HTMLAttributes<HTMLElement>) {
  const contactInfo: ContactInfo[] = [
    {
      icon: "location-icon.svg",
      info: "123 Maple Street, Springfield, IL, USA",
    },
    {
      icon: "phone-icon.svg",
      info: "+1 (650) 555-0198",
    },
    {
      icon: "mail-icon.svg",
      info: "hello@abstractly.com",
    },
  ];

  return (
    <section className={styles.sectionWrapper} {...props}>
      <div className={styles.infoSection}>
        <div className={styles.header}>
          <h3 className={styles.heading}>Talk to our team</h3>
          <p className={styles.subheading}>
            We're committed to delivering the support you require to make your
            experience as smooth as possible.
          </p>
        </div>
        <div className={styles.contactSection}>
          {contactInfo.map((item, index) => {
            return (
              <div key={index + 1} className={styles.contact}>
                <div className={styles.iconWrapper}>
                  <Image
                    source={"/icons/" + item.icon}
                    text="decorative icon"
                  ></Image>
                </div>
                <p className={styles.contactDescription}>{item.info}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className={styles.formWrapper}>
        <form action="/submit" className={styles.form}>
          <div className={styles.userInfo}>
            <div className={styles.formEntry}>
              <label htmlFor="text">Name</label>
              <Input
                id="text"
                type="text"
                placeholder="Your Name"
                hint="Enter Your Name"
                errorMessage="Use only letters"
              ></Input>
            </div>
            <div className={styles.formEntry}>
              <label htmlFor="email">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="example@example.com"
                hint="Enter your email here"
                errorMessage="Enter a valid email address"
              ></Input>
            </div>
          </div>
          <div className={styles.formEntry}>
            <label htmlFor="message">Message</label>
            <TextArea
              placeholder="Write your message..."
              charLimit={500}
              rowNumber={5}
            ></TextArea>
          </div>
          <Button
            buttonType="primary"
            size="small"
            type="submit"
            className={styles.button}
          >
            Submit
          </Button>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
