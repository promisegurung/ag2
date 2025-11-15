import React from "react";
import TakeMeButton from "../../components/takeMeButton/takeMeButton";
import styles from "./callToAction.module.css";
export default ({ content }) => (
  <div className={styles.callToActionContainer}>
    <div className={styles.content}>{content}</div>
    <TakeMeButton />
  </div>
);
