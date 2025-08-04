import styles from "./SectionHeader.module.scss";

export interface HeadingData {
  caption?: string;
  heading: string;
  subheading: string;
}

export interface SectionHeaderProps {
  captionVisibility: "visible" | "invisible";
  headingData: HeadingData;
}

function SectionHeader({ captionVisibility, headingData }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.title}>
        {captionVisibility === "visible" ? (
          <p className={styles.caption}>{headingData.caption ?? null}</p>
        ) : null}
        <h3 className={styles.heading}>{headingData.heading}</h3>
      </div>
      <p className={styles.subHeading}>{headingData.subheading}</p>
    </div>
  );
}

export default SectionHeader;
