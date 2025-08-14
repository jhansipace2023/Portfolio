import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Jhansi</h1>
        <p className={styles.description}>
          I'm a passionate Computer Science Engineering student with a knack for turning ideas into impactful software solutions. 
          With a CGPA of 8.89, I combine strong programming, problem-solving, and database management skills to build efficient, real-world applications.
        </p>
        <a href="mailto:jhansi8867@email.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
